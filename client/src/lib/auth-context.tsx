import { createContext, useContext, useEffect, useState } from "react";
import { 
  User as FirebaseUser, 
  onAuthStateChanged, 
  signInWithRedirect, 
  signOut as firebaseSignOut,
  getRedirectResult,
  GoogleAuthProvider
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, googleProvider, db } from "./firebase";
import type { User } from "@shared/schema";

interface AuthContextType {
  user: FirebaseUser | null;
  userProfile: User | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let hasHandledRedirect = false;

    // Handle redirect result once
    getRedirectResult(auth)
      .then(async (result) => {
        if (result && result.user && !hasHandledRedirect) {
          hasHandledRedirect = true;
          // Check if user profile exists, if not create a default one
          const userDoc = await getDoc(doc(db, "users", result.user.uid));
          if (!userDoc.exists() && result.user.email) {
            // Create a default student profile for new users
            // Admin will need to update their role
            const displayName = result.user.displayName || result.user.email.split("@")[0];
            await fetch("/api/users/create-from-auth", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                uid: result.user.uid,
                email: result.user.email,
                nameEn: displayName,
                nameKh: displayName,
                role: "student",
                photoURL: result.user.photoURL || undefined,
              }),
            });
          }
        }
      })
      .catch((error) => {
        console.error("Redirect error:", error);
      });

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      
      if (firebaseUser) {
        // Fetch user profile from Firestore
        const userDoc = await getDoc(doc(db, "users", firebaseUser.uid));
        if (userDoc.exists()) {
          setUserProfile(userDoc.data() as User);
        } else {
          // If still no profile, user needs to be set up by admin
          setUserProfile(null);
        }
      } else {
        setUserProfile(null);
      }
      
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const signInWithGoogle = async () => {
    await signInWithRedirect(auth, googleProvider);
  };

  const signOut = async () => {
    await firebaseSignOut(auth);
    setUserProfile(null);
  };

  return (
    <AuthContext.Provider value={{ user, userProfile, loading, signInWithGoogle, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
