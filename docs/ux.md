# UX Design: Benji and the Wheels of Creativity - Digital Jeepney Designer

## UX Overview

**Design Philosophy:** Kid-first, joyful, and accessible. Every interaction should feel rewarding and encourage creative expression while celebrating Filipino cultural heritage.

---

## User Personas

### Primary User: Student Designer (Ages 9-12)

**Name:** Maria  
**Goal:** Express creativity through jeepney customization  
**Pain Points:**
- Gets frustrated with complex interfaces
- Wants instant visual feedback
- Loses interest if things take too long
- Needs encouragement and positive reinforcement

**Behaviors:**
- Explores features through play, not reading
- Loves seeing results immediately
- Shares designs with friends
- Wants to see what others created

**Device:** iPad or tablet (70%), chromebook (20%), laptop (10%)

---

### Secondary User: Educator/Parent

**Name:** Mr. Santos (Teacher)  
**Goal:** Use app in classroom to teach creativity + Filipino culture  
**Pain Points:**
- Needs class management tools
- Wants to track student progress
- Concerned about child safety online
- Limited time to set up activities

**Behaviors:**
- Sets up bulk accounts for class
- Assigns design challenges
- Monitors appropriate content
- Uses as creative outlet time

**Device:** Desktop (80%), iPad (20%)

---

### Tertiary User: Parent/Guardian

**Name:** Lola Carmen (Grandmother)  
**Goal:** Support grandchild's learning, understand the app  
**Pain Points:**
- Concerned about privacy/safety
- Wants clear parental controls
- Doesn't want complicated consent flows
- Wants to see what child created

**Behaviors:**
- Approves account creation
- Views child's designs
- May help child design

**Device:** Phone (50%), desktop (50%)

---

## Core User Flows

### Flow 1: First-Time User Onboarding

```
Landing Page
  ↓
"Start Designing" CTA
  ↓
Age Check
  ├─ "I'm 13 or older" → Email verification → Design App
  └─ "I'm under 13" → Parent Email Required → Parent Consent Email → Design App
  
Parent Email Flow (Async):
  ├─ Parent receives: "Your child wants to use Jeepney Designer"
  ├─ Parent clicks link → Quick consent form
  ├─ Confirmation sent to child's account
  └─ App unlocked for child
```

**Design Details:**
- Age gate is a simple toggle, not a dropdown
- Parent email field has friendly copy: "We'll email them once (promise!)"
- Consent form is one-page maximum
- Child can start exploring while waiting for parent consent
- Visual feedback: progress bar or checkmark

---

### Flow 2: Creating a Design (Main Experience)

```
App Loads
  ↓
See Jeepney in Center
  ├─ 3D model visible immediately (no loading screen if possible)
  ├─ Subtle rotate hint ("Drag to rotate")
  └─ Glow effect indicates it's interactive
  
Select Color Tool
  ↓
Tap Jeepney Part
  ├─ Part highlights in glow
  ├─ Color picker appears
  └─ Visual feedback: part changes color in real-time
  
Customize Colors
  ├─ Try different colors (instant preview)
  ├─ Color picker suggestions based on Filipino culture
  ├─ Saved color palette (personalization)
  └─ Undo/Redo always available
  
Add Patterns/Designs
  ├─ Decal library opens
  ├─ Drag-and-drop decals onto jeepney
  ├─ Rotate/scale/opacity controls
  └─ Real-time preview
  
Save Design
  ├─ "Give your jeepney a name" prompt
  ├─ Optional: Add description
  ├─ Preview thumbnail
  └─ Auto-saves to gallery
```

**Key Interactions:**
- **Tap to Select:** Touch-friendly target size (min 44x44px)
- **Color Picker:** Large swatches, organized by theme
- **Real-time Preview:** Zero latency (updates on interaction)
- **Undo/Redo:** Visible buttons, keyboard shortcuts (Ctrl+Z/Cmd+Z)
- **Save Confirmation:** Toast notification + confetti animation

---

### Flow 3: Sharing a Design

```
Design Completed
  ↓
Tap "Share" Button
  ├─ Modal appears with options:
  │  ├─ "Share Link" (generate shareable URL)
  │  ├─ "Export PNG" (download image)
  │  ├─ "Post to Gallery" (make public)
  │  └─ "Send to Friend" (email share)
  │
  └─ Social sharing confirmation (friend can view/remix)

Generate Share Link Flow:
  ├─ Backend creates unique token
  ├─ Copy to clipboard (1-tap)
  ├─ "Send in message" suggested next step
  ├─ Link opens preview of design
  └─ Option to "Remix This Design"
```

**Design Details:**
- Copy-to-clipboard has visual feedback (checkmark appears)
- Share modal is bottom-sheet on mobile (swipe to dismiss)
- QR code option for easy classroom sharing
- Share link includes design preview (social cards work)

---

### Flow 4: Browsing Gallery (Phase 2+)

```
Tap "Browse Designs" (Gallery Tab)
  ↓
See 20 Designs in Grid (infinite scroll)
  ├─ Thumbnail image visible
  ├─ Designer name + "✨ liked by 12 people"
  ├─ Quick reaction icons (hover shows emoji picker)
  └─ Real-time updates (new designs appear smoothly)

Filter/Search Options:
  ├─ Sort: Recent, Popular, Trending
  ├─ Filter: Colors, Patterns, Themes
  └─ Search: "gold jeepney", "flowers", etc.

Tap Design Card
  ↓
Full Preview Modal Opens
  ├─ High-res design image
  ├─ Designer name + bio
  ├─ Comments section (emoji reactions + text)
  ├─ View count + like count
  └─ Action buttons: Like, Comment, Remix

Remix Option:
  ├─ "Remix This Design" button
  └─ Loads design in editor with attribute to original
```

**Design Details:**
- Infinite scroll with lazy loading (no pagination)
- Emoji reactions (5 quick options: ❤️🔥👍✨💪)
- Comments disabled for users under 13 (parent controls)
- Gallery updates in real-time (new designs animate in)
- Pull-to-refresh gesture on mobile

---

### Flow 5: Benji Character Interaction (Phase 3+)

```
See Benji Avatar in Corner
  ↓
Click/Tap Benji
  ├─ Character animates
  ├─ "Hi! I'm Benji. Want help designing?" appears
  └─ Voice plays (optional toggle in settings)

Chat Options Appear:
  ├─ "Show me color ideas"
  ├─ "Tell me about jeepneys"
  ├─ "Help me get started"
  └─ "Free chat mode"

Select Option or Type
  ↓
Benji Responds
  ├─ Animated character expression changes
  ├─ Text appears in chat bubble
  ├─ Voice narration plays (if enabled)
  └─ Relevant suggestions appear (e.g., "Try gold!")
```

**Design Details:**
- Benji appears in bottom-right, unobtrusive
- Toggleable (kids can hide if wanted)
- Personality: Encouraging, Filipino heritage connection
- Responses contextualized to current design
- Voice is warm, age-appropriate (Filipino-accented English option)

---

## Information Architecture (IA)

### Site Map

```
Benji & The Wheels of Creativity
│
├── Landing Page (/)
│   ├── Hero section with jeepney animation
│   ├── "Start Designing" CTA
│   └── About section (book connection)
│
├── Design Studio (/design)
│   ├── 3D Canvas (primary)
│   ├── Toolbar
│   │   ├─ Color Picker
│   │   ├─ Patterns/Decals
│   │   ├─ Save
│   │   ├─ Export
│   │   └─ Share
│   ├── Design Panel (right sidebar)
│   │   ├─ Recent Colors
│   │   ├─ Undo/Redo
│   │   └─ Design Name
│   └── Benji Helper (bottom-right)
│
├── Gallery (/gallery)
│   ├── Design Grid
│   ├── Filters & Search
│   ├── Design Detail Modal
│   └── Comments/Reactions
│
├── My Designs (/my-designs)
│   ├── My Creations Grid
│   ├── Sort/Filter Options
│   └─ Edit/Delete Actions
│
├── Authentication
│   ├── /auth/signup (age gate + parent consent)
│   ├── /auth/verify (email verification)
│   └── /auth/logout
│
├── Profile (/profile)
│   ├── Display Name
│   ├── My Stats (designs, likes, comments)
│   ├── Achievements/Badges
│   ├── Settings
│   │   ├─ Privacy Controls
│   │   ├─ Voice On/Off
│   │   ├─ Notifications
│   │   └─ Data/Account
│   └── Parent Dashboard (if under 13)
│
├── Help & Resources (/help)
│   ├── Getting Started Tutorial
│   ├── FAQ
│   ├── Keyboard Shortcuts
│   └── Report Issue
│
└── Legal
    ├── Privacy Policy
    ├── Terms of Service
    └── COPPA Disclosure
```

---

## Layout & Wireframes

### Design Studio Layout

```
┌──────────────────────────────────────────────────────────────┐
│  Logo        Design Name              [Save] [Export] [Share] │  ← Toolbar
├────────────────────────────────────────────────────────────────┤
│                          │  ┌──────────┐                       │
│                          │  │ Color    │                       │
│      3D Jeepney          │  │ Picker   │                       │
│      Canvas              │  │ (if open)│  ← Design Panel       │
│      (Rotatable)         │  │          │     (Right Sidebar)   │
│                          │  │          │                       │
│                          │  │ Recent   │                       │
│                          │  │ Colors   │                       │
│                          │  │          │                       │
│                          │  └──────────┘                       │
│                          │                                      │
│                          │  [✏️ Patterns]                      │
│                          │  [🎨 Textures]                      │
│                          │                                      │
├────────────────────────────────────────────────────────────────┤
│   🤖 Benji Helper  [?] Help                          [⚙️] Menu │
└────────────────────────────────────────────────────────────────┘

Mobile View (Vertical Stack):
┌──────────────────────────┐
│ [Menu] Design... [Share] │  ← Top Toolbar
├──────────────────────────┤
│                          │
│  3D Jeepney Canvas       │  ← Full Width
│  (Main Focus)            │
│                          │
├──────────────────────────┤
│ [Color] [Pattern] [More] │  ← Bottom Tab Bar
└──────────────────────────┘
```

### Gallery Layout

```
Desktop (3-column grid):
┌─────────────────────────────────────────────────┐
│ [Filters ▼] [Search 🔍]        [Sort ▼]        │ ← Controls
├─────────┬─────────┬──────────────────────────────┤
│ Design1 │ Design2 │ Design 3                     │
│ by User │ by User │ by User                      │
└─────────┴─────────┴──────────────────────────────┘
│ Design4 │ Design5 │ Design 6                     │
└─────────┴─────────┴──────────────────────────────┘
(Infinite scroll ↓)

Mobile (Single column):
┌──────────────────┐
│ [Filters] [Sort] │
├──────────────────┤
│ Design Thumbnail │
│ by Username      │
│ ❤️ 12  💬 3     │
├──────────────────┤
│ Design Thumbnail │
│ by Username      │
│ ❤️ 8   💬 1     │
├──────────────────┤
(Infinite scroll ↓)
```

---

## Visual Design System

### Color Palette

**Primary Colors (Jeepney-Inspired):**
- **Gold:** `#FFD700` - Celebration, Filipino warmth
- **Teal:** `#208596` - Trust, calm focus
- **Coral:** `#FF6B6B` - Energy, excitement
- **Forest Green:** `#2D5016` - Nature, stability

**Accent Colors:**
- **Electric Purple:** `#9D4EDD` - Magic, creativity
- **Sunny Yellow:** `#FFC300` - Joy, friendliness
- **Deep Red:** `#B91C1C` - Passion (used sparingly)

**Neutral Palette:**
- **White:** `#FFFFFF` - Background, clarity
- **Light Gray:** `#F5F5F5` - Secondary backgrounds
- **Dark Gray:** `#4B5563` - Text, UI elements
- **Black:** `#1A1A1A` - Primary text

**Semantic Colors:**
- **Success (Green):** `#10B981` - Design saved, confirmation
- **Error (Red):** `#EF4444` - Warnings, destructive actions
- **Warning (Orange):** `#F97316` - Attention, info
- **Info (Blue):** `#3B82F6` - Notifications, tips

---

### Typography

**Font Stack (Kid-Friendly):**
```
Primary: "Outfit", "Inter", sans-serif
  - Clean, modern, highly readable
  - Good letterform distinction (1/l, 0/O)
  
Headings: "Poppins", "Outfit"
  - Friendly, playful weight (600-700)
  
Code/Monospace: "Fira Code", monospace
  - Used for technical content only
```

**Size & Weight Scale:**

| Purpose | Size | Weight | Line Height |
|---------|------|--------|-------------|
| H1 (Page Title) | 32px | 700 | 1.2 |
| H2 (Section) | 24px | 600 | 1.3 |
| H3 (Subsection) | 20px | 600 | 1.4 |
| Body (Main Text) | 16px | 400 | 1.6 |
| Body Small | 14px | 400 | 1.5 |
| Label | 12px | 600 | 1.4 |
| Tiny (Hints) | 11px | 400 | 1.3 |

**Accessibility:**
- Minimum 16px for body text (no pinch-to-zoom needed)
- Line height ≥1.5 for readability
- Contrast ratio ≥4.5:1 for normal text
- Contrast ratio ≥3:1 for large text

---

### Spacing & Layout

**8px Base Unit System:**
```
xs: 4px      (small gaps, tight spacing)
sm: 8px      (default spacing)
md: 16px     (section spacing)
lg: 24px     (larger sections)
xl: 32px     (major sections)
2xl: 48px    (layout shifts)
```

**Responsive Breakpoints:**
```
Mobile:      320px - 640px   (1-column, stacked)
Tablet:      641px - 1024px  (2-column)
Desktop:     1025px+         (3+ column, full width)
```

---

### Components

#### Buttons

**Primary Button (CTA):**
```
Background: Gold (#FFD700)
Text: Dark Gray (#4B5563)
Padding: 12px 24px
Border Radius: 8px
Font Weight: 600
Hover: Darker gold (#E6C200)
Active: Even darker (#D4A500)
Disabled: Gray (#CCCCCC)
Min touch target: 44x44px
```

**Secondary Button:**
```
Background: Light Gray (#F5F5F5)
Border: 2px solid Dark Gray (#4B5563)
Text: Dark Gray
Padding: 10px 22px
Hover: Slightly darker gray
```

**Icon Button:**
```
Size: 40x40px (min 44x44 for touch)
Background: Transparent
Border: None
Hover: Light gray background
Color: Teal (#208596)
```

#### Color Picker

**Design:**
- Large swatch grid (8x5 = 40 colors)
- Swatches: 48x48px (touchable)
- Organized by theme: Warm, Cool, Pastels, Vibrant
- Custom color input (hex code field)
- Recent colors strip (12 colors)
- Opacity slider (0-100%)

#### Form Inputs

**Text Input:**
```
Height: 44px (mobile touch target)
Padding: 12px 16px
Border: 2px solid Light Gray
Border Radius: 8px
Focus: 2px solid Teal, glow effect
Font: 16px (prevents zoom on iOS)
```

**Select Dropdown:**
```
Same as text input
Custom styling (no native dropdown arrow)
Options list: max-height 200px, scroll if needed
```

**Toggle/Checkbox:**
```
Size: 24x24px
Checked: Teal background
Unchecked: Light gray border
Rounded corners
Smooth transition (200ms)
```

---

### Animations & Micro-interactions

**Entrance Animations:**
```
Fade In: opacity 0→1 (300ms ease-out)
Slide In: transform translateY(20px)→0 (300ms ease-out)
Scale: transform scale(0.95)→1 (300ms ease-out)
```

**Interactive Feedback:**
```
Button Tap: Scale 0.98 (100ms)
Color Change: Smooth transition (150ms)
Hover Effects: Background color change (200ms)
Loading Spinner: 2s rotation loop
```

**Success Confirmations:**
```
Confetti animation (when design saves)
Checkmark animation (when action completes)
Toast notification slides in (bottom-right)
```

**Transitions:**
```
Page change: Fade (200ms)
Modal open/close: Scale + fade (300ms)
Dropdown open: Slide + fade (250ms)
Tooltip appear: Fade (150ms)
```

---

## Accessibility (WCAG 2.1 AA Compliance)

### Keyboard Navigation

**Tab Order:**
- Logical left-to-right, top-to-bottom flow
- Focus visible at all times (2px outline, Teal color)
- Skip links to main content
- Escape closes modals/dropdowns

**Keyboard Shortcuts:**
```
Ctrl/Cmd + Z          → Undo
Ctrl/Cmd + Shift + Z  → Redo
Ctrl/Cmd + S          → Save
Ctrl/Cmd + E          → Export
Space                 → Activate button (when focused)
Enter                 → Activate link/button
Arrow Keys            → Navigate lists/grids
Home/End              → Jump to start/end of list
```

### Screen Reader Support

- **Semantic HTML:** `<button>`, `<nav>`, `<main>`, `<section>`
- **ARIA Labels:** `aria-label` for icon buttons
- **ARIA Descriptions:** `aria-describedby` for complex components
- **Live Regions:** `aria-live="polite"` for toast notifications
- **Image Alt Text:** All images have descriptive alt text
- **Form Labels:** Associated `<label>` elements

**Example:**
```html
<button 
  aria-label="Save design as PNG" 
  aria-describedby="export-help"
>
  📥 Export
</button>
<span id="export-help">Download your design as a high-quality image</span>
```

### Color & Contrast

- **Text Contrast:** 4.5:1 (normal), 3:1 (large text)
- **UI Component Contrast:** 3:1 minimum
- **Avoid Relying on Color Alone:** Icons + color for status
- **Color Blind Mode:** Settings option for accessible palette

### Motor Accessibility

- **Touch Targets:** Minimum 44x44px
- **Click Accuracy:** Large buttons, spacing between clickables
- **Gesture Alternatives:** All gestures have button alternatives
- **No Time Limits:** Tasks don't auto-expire
- **Shake/Vibration Optional:** Can be toggled off

---

## Error Handling & Feedback

### Error Messages

**Style Guide:**
- **Tone:** Helpful, not blaming ("It looks like..." not "You did...")
- **Clarity:** Specific reason, actionable next step
- **Location:** Inline near the problem, not generic error alert
- **Color:** Red (#EF4444) with icon

**Examples:**

❌ BAD: "Error uploading file"
✅ GOOD: "Image too large (max 10MB). Try compressing it with a tool like Compressor.io"

❌ BAD: "Network error"
✅ GOOD: "Connection lost. Check your WiFi and try again."

---

### Toast Notifications

**Types:**
```
Success (Green)    → "Design saved! ✨"
Error (Red)        → "Upload failed. Try again?"
Warning (Orange)   → "Changes not saved. Still want to leave?"
Info (Blue)        → "3 people are viewing the gallery"
```

**Behavior:**
- Auto-dismiss after 4 seconds (except errors)
- Stacked if multiple (max 3 visible)
- Swipe to dismiss on mobile
- Persistent until action taken (errors)

---

## Onboarding & Tutorials

### First-Run Experience

```
1. Welcome Screen (2 seconds)
   "Welcome to Jeepney Designer!"
   Brief animation of jeepney

2. Age Gate (1 step)
   "How old are you?"
   [<13] [≥13]

3. If <13: Parent Email
   "We'll send a quick email to your parent"
   [Email input]

4. Name/Nickname (Optional)
   "What's your name?"
   [Text input]

5. Quick Tutorial (Skippable)
   "Let's design! Tap the jeepney to change colors"
   → Highlights color picker
   → Confirms: "Got it! 👍"

6. Celebrate First Design
   "You did it! Your first jeepney 🎉"
   [Save] [Share]
```

**Design Principle:** Minimize friction. Skippable but encourage completion.

---

### Contextual Tips

**Tooltips (hover on desktop, tap on mobile):**
```
"Drag to rotate the jeepney"
"Click to add stickers"
"Share your design with friends"
"Browse designs in the gallery →"
```

**Pulsing Hints:**
- Subtle pulse on unused features (first 3 days)
- Animated "new" badge on new features
- Tooltip on hover/focus

---

## Mobile-Specific Considerations

### iPhone/iPad Optimizations

**Safe Area Handling:**
- Avoid notch area (use safe-area-inset)
- Bottom bar doesn't obstruct content
- Full-width on non-notched devices

**Touch Gestures:**
```
Tap              → Select color, open menu
Long Press       → Context menu (copy, delete)
Drag             → Rotate/zoom jeepney
Pinch            → Zoom in/out
Two-Finger Tap   → Pan (on 3D canvas)
Swipe Down       → Dismiss modal
Pull Down        → Refresh gallery
```

**Performance:**
- Lazy load images
- Debounce scroll events
- Minimize repaints during rotation
- Cache 3D model in service worker

### Android-Specific

**Material Design Adaptation:**
- Navigation buttons (back, home)
- System gestures respected
- Haptic feedback on interactions
- Dark mode support

---

## Educator Features (Phase 2+)

### Class Dashboard (Teacher View)

```
┌────────────────────────────────────────┐
│ Class: 5th Grade Art               [+] │
├────────────────────────────────────────┤
│ Students: 28    Designs: 156        │
├─────────────────┬────────────────────────┤
│ Today's Challenge:                      │
│ "Design a jeepney that tells           │
│  your family story"                     │
│ [Edit Challenge]                        │
├────────────────────────────────────────┤
│ Student Progress:                       │
│ ✅ Maria - Completed            [View] │
│ ⏳ Juan - In Progress, 2min left       │
│ ⭕ Ana - Not Started                    │
│ ...                                     │
├────────────────────────────────────────┤
│ Gallery Submissions (28)                │
│ [Approve All] [Moderation Queue]       │
└────────────────────────────────────────┘
```

---

## Performance & Loading States

### Loading States

**Skeleton Screens (preferred over spinners):**
```
While 3D model loads:
┌─────────────────────────┐
│ [Gray rect - model]     │
│ [Gray rect - toolbar]   │
└─────────────────────────┘
(Gray boxes pulse gently)
```

**Spinners (only for uploads/async):**
```
Rotating loading icon
"Saving your design..."
(Show progress if >2 seconds)
```

### Empty States

**No Designs Yet:**
```
[Empty jeepney icon]

"You haven't designed yet!"

[Start Designing] button

"Tap to create your first jeepney design"
```

**No Gallery Results:**
```
[Search icon with question mark]

"No designs found"

"Try adjusting your filters or search"

[Clear Filters] [Browse Gallery]
```

---

## Haptic & Audio Feedback

### Haptic Feedback (Vibration)

```
Tap selection    → Light tap (10ms)
Success action   → Double tap (20ms each)
Error            → Sharp pulse (50ms)
Long press       → Medium pulse (30ms)
```

### Sound Effects

- **Toggle:** Soft chime (optional, can disable)
- **Save:** Success bell (optional)
- **Share:** Sparkle sound (optional)
- **Default:** Muted (opt-in via settings)

---

## Settings & Preferences

### User Settings Page

```
┌─────────────────────────────────────┐
│ Profile                             │
│ Display Name: [Maria          ]    │
│ Email: maria@school.edu             │
├─────────────────────────────────────┤
│ Preferences                         │
│ ☑️ Voice narration (Benji)         │
│ ☑️ Sound effects                    │
│ ☐ Haptic feedback                   │
│ ☑️ Notifications                    │
├─────────────────────────────────────┤
│ Privacy                             │
│ Make my designs public      [Toggle]│
│ Allow comments              [Toggle]│
│ Share stats with teacher    [Toggle]│
├─────────────────────────────────────┤
│ Parent Controls (if <13)            │
│ Parent email: mom@email.com         │
│ [Change Parent] [Request Approval]  │
├─────────────────────────────────────┤
│ Danger Zone                         │
│ [Export All My Data]               │
│ [Delete My Account]                │
└─────────────────────────────────────┘
```

---

## Design System Implementation

### Component Library (Storybook)

All components documented with:
- Visual variants
- Accessibility notes
- Usage examples
- Props documentation
- Do's and Don'ts

**Key Components:**
- Button (primary, secondary, icon, loading)
- Input (text, select, color picker)
- Modal (alert, form, confirmation)
- Toast notification
- Card
- Badge
- Tooltip
- Dropdown menu
- Tabs
- Pagination

---

## Testing & Validation

### Usability Testing Plan

**Phase 1 (MVP):**
- 5-8 kids (target age 9-12)
- Task: Design jeepney, save, export
- Observation points: Confusion, delight, frustration

**Phase 2 (Gallery):**
- 10-12 kids + 2 teachers
- Task: Create, share, comment, browse
- Focus: Social features usability

**Phase 3 (AI):**
- Kids with Benji interaction
- Educators with class management
- Parents with consent/controls

### Metrics to Track

```
Engagement:
- Session duration
- Features used
- Repeat visits
- Share rate

Usability:
- Task completion rate
- Time to first design
- Error rates
- Feature discovery

Retention:
- Day 1, 7, 30 retention
- Design creation frequency
- Gallery browsing time
```

---

## Appendix: Design Assets

### Jeepney Customization Sections

**Body Parts Available for Coloring:**
1. **Main Body** (base color)
2. **Roof/Canopy** (top shelter)
3. **Jeepney Lights** (decorative trim)
4. **Bumper/Chrome** (front/back detail)
5. **Wheels** (tires)
6. **Windows** (optional tinting)
7. **Doors** (if applicable)
8. **Decorative Stripes** (accent)

**Pattern/Decal Library Themes:**
- **Cultural:** Baybayin script, indigenous patterns, Catholic symbols
- **Natural:** Flowers, stars, waves, mountains
- **Celebratory:** Confetti, fireworks, ribbons, balloons
- **Filipino:** Roosters, coconuts, pineapples, jeepney icons
- **Modern:** Geometric shapes, gradients, neon effects

---

### Benji Character Personality

**Voice/Tone:**
- Warm, encouraging, not preachy
- Uses "we" language ("Let's create together!")
- Celebrates effort, not just results
- Filipino heritage connection ("Very nice! Reminds me of...")

**Appearance:**
- Friendly character design (round, approachable)
- Animated expressions (happy, thoughtful, excited)
- Filipino cultural references (clothing, accessories)
- Age-appropriate (looks like an older kid/young adult)

---

### Interaction Principles (WCAG, but kid-focused)

1. **Visibility:** Important elements are always visible (no hidden submenus)
2. **Feedback:** Every action has instant visual/audio feedback
3. **Constraints:** Limited dangerous actions (confirm before delete)
4. **Consistency:** Same actions work the same way everywhere
5. **Exploration:** Safe to try things (undo always available)
6. **Aesthetics:** Beautiful, colorful, joyful design
7. **Play:** Encourages experimentation and creativity
8. **Celebration:** Success moments are celebrated (confetti, sounds)

---

## Design Language Summary

| Principle | Implementation |
|-----------|----------------|
| **Kid-first** | Bright colors, large touch targets, simple language |
| **Joyful** | Animations, confetti, encouraging feedback |
| **Accessible** | High contrast, keyboard nav, screen reader support |
| **Fast** | Instant feedback, no loading screens, smooth animations |
| **Inclusive** | COPPA compliant, diverse character representation |
| **Educational** | Subtle learning, Filipino cultural integration |
| **Social** | Easy sharing, peer connection, community building |
| **Trustworthy** | Clear privacy controls, parental options, transparent |

