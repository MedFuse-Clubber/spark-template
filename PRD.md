# Planning Guide

A world clock and time zone converter that allows users to quickly compare times across multiple locations and convert specific times between zones.

**Experience Qualities**: 
1. **Immediate** - Results update in real-time as you adjust times or add zones, with no lag or waiting
2. **Clear** - Time zone differences are visually obvious at a glance through color coding and spacing
3. **Professional** - Clean, organized interface suitable for business calls and international coordination

**Complexity Level**: Light Application (multiple features with basic state)
This tool combines live clock displays with time conversion capabilities and persistent user preferences for saved time zones, requiring state management but maintaining a focused, single-view interface.

## Essential Features

**Live World Clocks**
- Functionality: Display current time in multiple user-selected time zones simultaneously
- Purpose: Quick reference for coordinating across global teams
- Trigger: Automatic on page load, updates every second
- Progression: Page loads → Default zones display → Times update continuously → User sees all zones at once
- Success criteria: Times are accurate to the second and sync with system time

**Add/Remove Time Zones**
- Functionality: Search and select from comprehensive list of world time zones
- Purpose: Customize the display to show only relevant locations
- Trigger: Click "Add Time Zone" button
- Progression: Click button → Search/select dropdown appears → Type or scroll to find zone → Select zone → Zone card appears with current time → User can remove via X icon
- Success criteria: Zones persist between sessions, easy to add/remove

**Time Converter**
- Functionality: Set a specific time in one zone and see equivalent times in all displayed zones
- Purpose: Schedule meetings and coordinate events across time zones
- Trigger: User clicks time on any zone card or uses dedicated converter
- Progression: Click time input → Time picker appears → Select time → All zones update to show equivalent time → Visual indicator shows which zone was the reference
- Success criteria: Conversions are accurate accounting for DST, UI clearly shows reference zone

**UTC Offset Display**
- Functionality: Show the UTC offset for each time zone
- Purpose: Help users understand time zone relationships and differences
- Trigger: Automatic with each displayed zone
- Progression: Zone displays → Offset shown as "+5:30" or "-8:00" format → Updates if DST changes apply
- Success criteria: Offsets are accurate and update for daylight saving changes

**Date Line Awareness**
- Functionality: Show when zones are on different calendar dates
- Purpose: Prevent scheduling confusion when zones cross midnight
- Trigger: Automatic when comparing zones
- Progression: Time displayed → Date badge shows if different from user's local date → Color coding indicates "tomorrow" or "yesterday"
- Success criteria: Date differences are immediately obvious

## Edge Case Handling

- **Empty State** - Show helpful prompt with suggested popular zones (NYC, London, Tokyo) when no zones are added
- **Duplicate Zones** - Prevent adding the same zone twice, show subtle notification
- **DST Transitions** - Handle daylight saving time changes automatically, show notification when transitions occur
- **Invalid Times** - During DST "spring forward", skip non-existent times (2:00-3:00 AM)
- **Midnight Crossings** - Clearly indicate when converted times cross into next/previous day
- **Search No Results** - Show "No zones found" message with search query displayed

## Design Direction

The design should evoke precision, reliability, and global connectivity - like a premium airline business class lounge display or a professional trading floor. Think sophisticated dashboard with a touch of elegance, emphasizing clarity and quick scanning.

## Color Selection

A refined palette inspired by aviation and global business, with deep blues suggesting nighttime worldwide and warm golds for daylight hours.

- **Primary Color**: Deep midnight blue `oklch(0.25 0.05 250)` - Conveys professionalism and global reach, anchors the interface
- **Secondary Colors**: Slate blue `oklch(0.45 0.03 250)` for secondary actions and muted backgrounds, creating depth without distraction
- **Accent Color**: Warm amber `oklch(0.75 0.15 70)` - Highlights active zones and important time conversions, suggesting sunlight and daytime
- **Foreground/Background Pairings**: 
  - Background (Soft cream `oklch(0.97 0.01 80)`): Midnight blue text `oklch(0.25 0.05 250)` - Ratio 9.2:1 ✓
  - Primary (Midnight blue `oklch(0.25 0.05 250)`): White text `oklch(1 0 0)` - Ratio 12.1:1 ✓
  - Accent (Warm amber `oklch(0.75 0.15 70)`): Midnight blue text `oklch(0.25 0.05 250)` - Ratio 4.9:1 ✓

## Font Selection

Typography should feel technical yet approachable, with excellent number readability for quick time scanning.

- **Typographic Hierarchy**: 
  - H1 (App Title): Space Grotesk Bold/32px/tight tracking
  - H2 (Zone Labels): Space Grotesk Medium/18px/normal tracking
  - Time Display: JetBrains Mono Bold/36px/tight tracking, tabular numbers
  - UTC Offsets: JetBrains Mono Regular/14px/wide tracking
  - Body Text: Inter Regular/14px/normal tracking

## Animations

Animations should emphasize the passage of time and smooth transitions between states, creating a calm, continuous flow.

- Time updates fade in subtly (100ms) to avoid jarring jumps
- Zone cards slide in from the side (300ms ease-out) when added
- Zone removal fades and scales down (200ms) for smooth disappearance
- Time picker opens with gentle scale and fade (200ms)
- Search dropdown slides down (150ms) with slight bounce for responsiveness
- Hover states on interactive elements have 100ms transitions for polish

## Component Selection

- **Components**: 
  - Card component for each time zone display with custom padding
  - Command component for searchable time zone selector
  - Popover for time picker interface
  - Button for primary actions (add zone, set time)
  - Badge for UTC offsets and date indicators
  - ScrollArea for zone list when many zones are added
  - Input for search functionality within Command
  - Separator to divide different sections
  
- **Customizations**: 
  - Custom time display component with large tabular figures
  - Zone card with gradient background hinting at day/night
  - Custom time picker with hour/minute selection
  - Date badge with conditional coloring for past/future dates
  
- **States**: 
  - Buttons: Solid primary for "Add Zone", ghost for remove icons, muted hover states
  - Zone cards: Subtle shadow at rest, elevated shadow on hover, border highlight on active/selected
  - Inputs: Focused state with accent color ring, valid/invalid states for time entry
  - Empty state: Large centered content with suggested actions
  
- **Icon Selection**: 
  - Plus icon for adding zones
  - X icon for removing zones  
  - Clock icon for time conversion mode
  - MagnifyingGlass for search
  - Globe for world clock sections
  
- **Spacing**: 
  - Container padding: p-6
  - Card padding: p-6
  - Element gaps: gap-4 for related items, gap-8 for sections
  - Zone card grid: grid with gap-4, responsive columns
  
- **Mobile**: 
  - Stack zone cards vertically on mobile (1 column)
  - Expand to 2 columns at md breakpoint, 3 at lg
  - Full-width search/add controls on mobile
  - Slightly smaller time displays on mobile (28px instead of 36px)
  - Fixed bottom bar for "Add Zone" button on mobile for easy access
