# School Management System (SMS) - Design Guidelines

## Design Approach

**Selected Framework: Modern Educational Dashboard** - Drawing inspiration from Linear's clean aesthetics, Notion's content organization, and Material Design's form patterns. This utility-focused system prioritizes data clarity, efficient workflows, and role-based experiences.

## Core Design Principles

1. **Hierarchy Through Function**: Clear visual separation between navigation, data display, and action areas
2. **Data-First Design**: Tables, lists, and cards optimized for scanning educational records
3. **Role-Specific Experiences**: Distinct dashboard layouts for Admin, Teacher, and Student roles
4. **Trust & Authority**: Professional appearance suitable for educational institutions

---

## Typography System

**Font Stack**: 
- Primary: Inter (Google Fonts) - for UI elements, labels, data tables
- Secondary: Merriweather (Google Fonts) - for announcements and long-form content

**Hierarchy**:
- Page Titles: text-3xl font-bold (Admin Dashboard, Grade Entry)
- Section Headers: text-xl font-semibold (Class Management, Recent Announcements)
- Card Titles: text-lg font-medium (Student Name, Subject Name)
- Body Text: text-base font-normal (table data, descriptions)
- Labels & Captions: text-sm font-medium (form labels, metadata)
- Fine Print: text-xs (timestamps, helper text)

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, and 8 consistently
- Component gaps: gap-4
- Section padding: p-6 to p-8
- Card padding: p-4 to p-6
- Form spacing: space-y-4

**Grid System**:
- Dashboard layouts: 12-column grid with sidebar
- Data tables: Full-width with responsive horizontal scroll
- Card grids: grid-cols-1 md:grid-cols-2 lg:grid-cols-3

**Container Strategy**:
- App shell: Full viewport with fixed sidebar (w-64)
- Main content: max-w-7xl mx-auto with p-6 to p-8
- Forms: max-w-2xl for optimal input field width
- Data tables: w-full within container

---

## Component Library

### Navigation & Layout

**Sidebar Navigation** (Admin, Teacher, Student):
- Fixed left sidebar (w-64, h-screen)
- Logo/school name at top (p-6)
- Role-based menu items with icons (Heroicons)
- Active state indicator with border-l-4
- User profile section at bottom with logout option
- Collapsible on mobile with hamburger menu

**Top Bar**:
- Breadcrumb navigation (text-sm)
- Page title (text-2xl font-bold)
- Quick actions (notifications bell, user avatar dropdown)
- Search bar for admin/teacher views (w-96)

### Dashboard Components

**Stat Cards** (for all dashboards):
- Grid of 3-4 cards showing key metrics
- Large number display (text-4xl font-bold)
- Label below (text-sm)
- Small trend indicator with icon
- Subtle background treatment differentiating each card

**Data Tables**:
- Striped rows for readability (even rows with subtle background)
- Fixed header row (sticky top-0)
- Action column on right (view, edit, delete icons)
- Sortable column headers with arrow indicators
- Pagination controls at bottom (10/25/50 items per page)
- Empty state with illustration and "Add First [Item]" CTA

**Student/Teacher Cards**:
- Profile photo thumbnail (w-16 h-16 rounded-full)
- Name prominently displayed (text-lg font-semibold)
- Role/class badge (text-xs px-2 py-1 rounded-full)
- Quick stats or info (3-4 data points)
- Hover state with subtle shadow increase

### Forms & Inputs

**Form Layout**:
- Vertical forms with consistent label-above-input pattern
- Form sections separated with space-y-6
- Input groups: space-y-2 (label, input, helper text)
- Form actions at bottom with primary/secondary button pair

**Input Fields**:
- Full-width inputs (w-full)
- Consistent height (h-11)
- Clear focus states with border treatment
- Validation states (success, error with icons)
- Required field indicators (*)
- Helper text below inputs (text-sm)

**Buttons**:
- Primary: Full rounded (rounded-lg), medium padding (px-6 py-2.5)
- Secondary: Same size with outline treatment
- Icon buttons: Square (w-10 h-10) with centered icon
- Destructive actions: Separate visual treatment

**Select/Dropdown**:
- Consistent with input height
- Chevron icon on right
- Multi-select with checkboxes for class/subject assignment

### Specialized Components

**Grade Entry Interface** (Teacher):
- Table layout with student list on left
- Subject columns for score entry
- Inline editing with input fields
- Term selector at top (dropdown)
- Bulk save button (sticky bottom bar)

**Attendance Tracker** (Teacher):
- Calendar date picker
- Class selector
- Student list with present/absent toggle buttons
- Summary stats at top (Present: X, Absent: Y)
- Submit attendance button

**Announcements Board**:
- Card-based layout with newest first
- Title (text-lg font-semibold)
- Timestamp and author (text-sm)
- Read more expansion for long content
- "New Announcement" button for admins

**Grade Display** (Student):
- Subject cards in grid
- Score prominently displayed (text-3xl font-bold)
- Term indicator
- Grade trend visualization (simple line graph or progress bar)

### Modal Dialogs

- Centered overlay with backdrop blur
- Card container (max-w-2xl with p-6)
- Header with title and close button
- Body content with appropriate spacing
- Footer with action buttons (right-aligned)

---

## Responsive Behavior

**Breakpoint Strategy**:
- Mobile (base): Single column, collapsible sidebar, stacked forms
- Tablet (md:768px): 2-column grids, visible sidebar toggle
- Desktop (lg:1024px): Full multi-column layouts, persistent sidebar

**Mobile Optimizations**:
- Bottom navigation bar for mobile (replacing sidebar)
- Touch-friendly tap targets (min-h-11)
- Horizontal scrolling for wide tables with sticky first column
- Simplified card layouts (vertical stack instead of horizontal)

---

## Images & Assets

**Icons**: Heroicons (outline for inactive, solid for active states)

**Images Needed**:
1. **Login/Landing Page**: Professional education-themed hero image showing students/classroom (full-width, h-96 to h-screen on desktop)
2. **Empty States**: Simple illustrations for "no students yet", "no grades recorded", "no announcements"
3. **Student Profile Photos**: Circular avatars throughout interface (w-12 h-12 for small, w-24 h-24 for profile pages)
4. **School Logo**: Top left of sidebar and login page

**Image Treatment**:
- Hero section: Full-width with subtle overlay for text legibility
- Buttons on hero: Blurred background (backdrop-blur-md) with semi-transparent background
- Profile photos: Fallback to initials in colored circle if no photo uploaded

---

## Role-Specific Dashboard Layouts

**Admin Dashboard**:
- 4 stat cards (Total Students, Total Teachers, Active Classes, Recent Announcements)
- Quick actions section (Add User, Create Class, View Reports)
- Recent activity feed
- System overview charts (enrollment trends, grade distribution)

**Teacher Dashboard**:
- 3 stat cards (My Classes, Total Students, Pending Grade Entries)
- Quick access to assigned classes (card grid)
- Today's attendance status
- Recent announcements

**Student Dashboard**:
- Personal info card with photo
- Current GPA/grade summary
- Upcoming assignments/events
- Announcements relevant to student's class
- Grade breakdown by subject (card grid)

---

## Animation & Interactions

**Minimal, Purposeful Motion**:
- Sidebar expand/collapse: 200ms ease
- Modal open/close: 150ms fade + scale
- Card hover: Subtle shadow increase (no motion)
- Form validation: Error shake (one-time, 300ms)
- Loading states: Simple spinner, no elaborate animations

**No Animations For**:
- Page transitions
- Scroll-triggered effects
- Table row updates
- Button clicks (use instant state changes)

---

This design creates a professional, efficient educational management system that prioritizes usability and data clarity while maintaining a modern, trustworthy aesthetic appropriate for school environments.