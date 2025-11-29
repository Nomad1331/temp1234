# CHANGELOG

All notable changes to the Solo Leveling System will be documented in this file.

## [1.9.0] - 2025-11-29

### Changed
- **Card Frame System Overhaul**: Completely redesigned with CODM-inspired 3D layered borders
  - New themed frames: Storm Wrath (lightning), Forest Spirit (nature), Void Walker (cosmic), Abyssal Lord (demon), Frozen Monarch (ice), Inferno Beast (fire), Divine Emperor (royal)
  - Multiple border layers creating depth effect (outer, middle, inner borders)
  - Themed corner decorations: tech (angular), ornate (decorative SVG), organic (vine-like), sharp (geometric)
  - Canvas-based animated effects: lightning bolts, floating particles, rising flames, twinkling stars, falling leaves, shimmer
  - Enhanced glow effects matching each theme's color palette

### Added
- **FrameBorder Component**: Modular 3D border system with layered gradients and corner ornaments
- **FrameEffects Component**: Canvas-based animation engine for theme-specific effects
- **New Animation Keyframe**: `stat-glow` for pulsing stat number effects

### Technical
- Refactored card frame system into separate components (`card-frame/FrameBorder.tsx`, `card-frame/FrameEffects.tsx`)
- Updated CardFrame interface with new style properties (primaryColor, secondaryColor, accentColor, outerBorder, middleBorder, innerBorder)
- Removed deprecated properties (borderGradient, patternOpacity)

## [1.8.0] - 2025-11-28

### Added
- **Pokemon-Style Card Frame System**: Collectible card designs for shareable stats
  - 8 unique card frame designs with 5 rarity tiers (Common, Rare, Epic, Legendary, Mythic)
  - Each frame features unique border gradients, glow effects, and corner styles
  - Card frames unlock from Reward Centre using credits (150-1000 credits)
  - Frame rarities: Common (free), Rare (150-200), Epic (300), Legendary (500), Mythic (1000)
- **Advanced Card Animations**: Multiple dynamic visual effects
  - Pulse, Shimmer, Glow, Particles, and Holographic animations
  - Canvas-based particle system with 30 floating particles for particle animation
  - Animated stat numbers with smooth scaling effects
  - Custom CSS keyframes for shimmer, glow, and holographic effects
- **Card Frame Shop**: New Reward Centre tab for frame purchasing
  - Browse all available card frames with preview functionality
  - Live preview dialog showing card with current player stats
  - Rarity badges with color-coded indicators
  - Purchase frames using credits earned from gameplay
  - Lock indicators for unavailable frames
- **Card Frame Customization**: Enhanced profile customization
  - Select from unlocked card frames in Customize page
  - Preview each frame with live player stats before applying
  - Frame selection persists across app
  - Visual indicators for locked/unlocked frames
- **Redesigned Stats Card**: Pokemon card-inspired layout
  - 2:3 aspect ratio card design (420px max width)
  - Dynamic styling based on selected frame
  - Corner decorations matching frame style (sharp/rounded/ornate/geometric)
  - Background overlays with frame-specific patterns and gradients
  - Compact stat display optimized for card format (3-letter abbreviations)
  - Glowing effects and shadows matching frame colors
  - Enhanced visual hierarchy with better spacing

### Changed
- **ShareableStatsCard Component**: Refactored to use new StatsCardFrame component
- **Rewards Page**: Added "Card Frames" tab between Rewards and XP Boosts (3 tabs total)
- **Customize Page**: Added card frame selection section with preview dialogs
- **Storage System**: Extended PlayerStats interface with `selectedCardFrame` and `unlockedCardFrames` properties
- **Design System**: Added custom animation keyframes (shimmer, glow, holographic, stat-number)

### Technical
- Created `src/lib/cardFrames.ts` with CARD_FRAMES definitions and getRarityColor utility
- Created `src/components/StatsCardFrame.tsx` for Pokemon-style card rendering with animations
- Created `src/components/CardFrameShop.tsx` for frame purchasing and preview interface
- Updated `src/index.css` with 4 new animation keyframes
- Storage migration automatically adds default frame to existing users
- Frame preview uses Dialog component for modal display

## [1.7.0] - 2025-11-27

### Fixed
- **Gate Failure Penalties**: Fixed bug where gate abandonment penalties weren't being applied to player stats
  - Penalties now properly deduct: -10% Credits, -10% XP, -5 all stats, -1 level
  - Applied with timeout to ensure proper state synchronization
- **Reward Centre Navigation**: Fixed button in Awakening page to properly navigate to Reward Centre tab
  - Now uses React Router navigation with automatic tab switching
  - User lands directly on Rewards tab instead of Daily Quests

### Changed
- **Credits Conversion Rate**: Updated from 2 XP = 1 credit to 10 XP = 1 credit
  - Makes credit economy more balanced and rewards more valuable
  - Quest completion now awards credits at 1/10th of XP value

### Added
- **Daily/Weekly Challenges System**: New separate challenge system with high-value rewards
  - Daily challenges: Complete X quests, achieve habits, perfect completion (200-300 XP rewards)
  - Weekly challenges: Complete 50 quests, maintain 7-day streak, clear gates, earn XP (1500-2500 XP rewards)
  - Auto-generates new challenges when previous ones expire or complete
  - Tracks progress automatically based on player activity
  - Rewards include XP, Gold, Gems, and Credits
  - New "Challenges" tab in Quests page
- **XP Boost Shop**: Purchase temporary XP multipliers with Gold and Gems
  - Minor Boost (1.5x): 200 Gold for 30 mins, 350 Gold + 5 Gems for 60 mins
  - Major Boost (2x): 400 Gold for 30 mins, 700 Gold + 10 Gems for 60 mins
  - Legendary Boost (3x): 25 Gems for 30 minutes
  - Active boost display with countdown timer
  - Only one boost can be active at a time
  - New "XP Boosts" tab in Quests page
- **Resource Earning Guide**: Added clear information on how to earn Gold and Gems
  - Gold: Earned from completing Gates (boss challenges)
  - Gems: Earned from completing Weekly Challenges
  - Info card displayed in XP Boost Shop

### Technical
- Added `challenges.ts` library for challenge generation and management
- Created `ChallengesPanel.tsx` component for challenge UI
- Created `XPBoostShop.tsx` component for boost purchasing system
- Extended Quests page with 4 tabs: Daily Quests, Challenges, XP Boosts, Rewards
- Challenge progress automatically tracked via storage monitoring
- Boost expiration tracked with localStorage persistence

## [1.6.0] - 2025-11-27

### Changed
- **Rank System**: E-Rank now persists until Level 5, D-Rank starts at Level 6 (previously Level 10)
- **Gate Restrictions**: Only one gate can be active at a time to prevent parallel challenges
- **Statistics Layout**: Moved Gold, Gems, and Credits from Status Window to Statistics section
- **Shadow Dungeon Gate**: Now unlocks at Level 6 instead of Level 5

### Added
- **Automatic Gate Progress Tracking**: Gate daily challenges now auto-complete when requirements are met
  - E-Rank (Goblin Cave): Auto-marks when all daily quests are complete
  - D-Rank (Shadow Dungeon): Auto-marks when all quests + 1 habit complete
  - C-Rank (Temple of Chaos): Auto-marks when all quests complete + 7-day streak maintained
  - B-Rank (Frozen Citadel): Auto-marks when all quests + all active habits complete
  - A-Rank & S-Rank: Auto-marks on 100% completion
  - System automatically checks progress when stats update
  - Auto-completes gate when all 7 days are done
- **Gate Failure Penalties**: Failing or abandoning a gate now applies severe penalties:
  - -10% Credits (rounded)
  - -10% Total XP (rounded)
  - -5 to each stat (Strength, Agility, Intelligence, Vitality, Sense)
  - -1 Level demotion (additional to level loss from XP reduction)
  - Total power reduction of 25
  - Stats cannot go below 10 minimum
  - New `applyGatePenalty()` method in usePlayerStats hook
- **Reward Cost Minimum**: Custom rewards must cost at least 20 credits
  - Validation on reward creation
  - Input field enforces minimum value
  - Helper text shows minimum requirement
- **Habit Statistics Panel**: Comprehensive analytics view with visual charts
  - Active habits count
  - Win rate percentage across completed habits
  - Best streak across all habits (calculated from completion history)
  - Total days tracked across all habits
  - Win/Loss/In Progress progress bars with percentages
  - Completion rate by individual habit with colored progress bars
  - Average completion rate for active habits
  - New fourth tab "Stats" in Habits page
- **Reward Centre Access**: Direct button in Statistics section to open Reward Centre

### Fixed
- Gate auto-completion now properly triggers when all 7 days are marked complete
- Gate challenge descriptions now clarify auto-completion behavior
- System warning updated to mention one-gate-at-a-time restriction and penalties

### Technical
- Added HabitStatistics.tsx component for analytics visualization
- Extended usePlayerStats hook with applyGatePenalty method
- Gates.tsx now monitors quest and habit completion via storage for auto-marking
- Enhanced gate status checking with more robust logic
- Default reward creditCost changed from 50 to 50 with 20 minimum

## [1.5.0] - 2025-11-27

### Added
- **Gates System**: Complete boss challenge system
  - 6 gates from E-Rank to S-Rank with escalating difficulty
  - 7-day commitment challenges with daily completion tracking
  - Rank-based visual styling with glowing effects
  - Loss counter that tracks failures
  - Progressive unlock system based on player level (E-Rank at Lv1, S-Rank at Lv100)
  - Dramatic lore text and system warnings for each gate
  - Special rewards: massive XP, Gold, and exclusive titles
  - Boss names: Goblin Chieftain, Shadow Beast, Chaos Knight, Ice Monarch, Red Dragon, Shadow Monarch
  - Status tracking: locked, active, completed, failed
  - Rechallenge system after failure
  - Daily challenge requirements that scale with difficulty
  
### Changed
- **Typography Enhancement**: All major headings now use Cinzel font
  - Status Window, Statistics, Daily Quests, Reward Centre, Gates, Habits, XP History
  - Creates consistent imperial/authoritative aesthetic throughout app
  - Matches Solo Leveling manhwa theme
  
### Technical
- Added Gate interface to storage.ts with comprehensive data structure
- Implemented gate state management with localStorage persistence
- Auto-unlock system checks player level on mount and level changes
- Default gates preloaded on first visit

## [1.4.0] - 2025-11-27

### Added
- **Credits System**: New currency for Reward Centre
  - Quests now award Credits (50% of XP value)
  - Credits displayed in Awakening page alongside Gold and Gems
  - Credits migration for existing saves
- **Reward Centre**: Complete reward management system
  - Create custom rewards with Credit costs
  - Default rewards included (1 Hour Free Time, Game for 30 mins, etc.)
  - Claim rewards by spending Credits
  - Reset claimed rewards
  - Delete unwanted rewards
  - Integrated as second tab in Quests page
- **Timezone Selector Overhaul**: Continuous scrolling UTC offset list
  - All timezones from UTC-11:00 to UTC+14:00
  - Includes half-hour offsets (UTC+05:30, UTC+09:30, etc.)
  - Organized chronologically by offset for easy navigation
  - Scrollable list with offset labels

### Changed
- **Status → Awakening**: Renamed page to match Solo Leveling theme
  - Updated navigation label
  - Updated route in App.tsx
  - Updated tab label
- **Total XP Display**: Moved from Status Window to Statistics card
  - Now prominently displayed below radar chart
  - Better visibility and more logical placement
- **Quest Completion**: Now awards both XP and Credits
  - Credits = 50% of XP reward value
  - Toast notifications updated to show both currencies
- **Quests Page Layout**: Added tabs for Quests and Reward Centre
  - Daily Quests in first tab
  - Reward Centre in second tab

## [1.3.1] - 2025-11-27

### Changed
- **Timezone Selector UX**: Reorganized timezone selector to sort by UTC offset ranges instead of geographic regions
  - Grouped timezones by offset ranges (UTC-11 to UTC-8, UTC-7 to UTC-6, etc.)
  - Makes it faster and easier for users to find their timezone
  - Updated dialog description to reflect new organization

## [1.3.0] - 2025-11-27

### Added
- **Automatic Win/Loss Detection**: Habits now automatically finalize when period ends
  - 80% completion rate or higher = automatic WIN and XP reward
  - Below 80% = automatic LOSS and XP penalty
  - Auto-detection runs on page load and after each day completion
  - Manual override buttons remain available for early finalization
  - Clear messaging shows completion rate and auto-detection threshold

### Fixed
- **CRITICAL**: Fixed XP not being awarded when habits are completed
  - Removed setTimeout wrapper that was causing XP to not persist properly
  - XP now correctly adds/subtracts immediately upon habit finalization
  - Both automatic and manual finalization now properly grant/deduct XP

### Changed
- Habits automatically finalize when goal period ends (no manual action needed)
- HabitGoalCard now shows auto-detection status and completion percentage
- Manual Won/Lost buttons now serve as override options only

## [1.2.0] - 2025-11-27

### Fixed
- Fixed habit completion buttons not appearing for short-duration habits (1-day goals)
- Habit goal cards now correctly show Won/Lost buttons when user completes all goal days OR when time period elapses
- Fixed daysElapsed calculation to include the current day
- Fixed Dialog accessibility warning by adding DialogDescription component

### Added - Phase 1: Habits System
- **Complete Habits tracking system** with full functionality
- **HabitGrid component**: GitHub-style contribution grid visualization
  - 7-row layout (days of week) with dynamic columns
  - Color intensity based on completion status
  - Current day highlighting with neon ring
  - Hover tooltips showing date and completion status
- **HabitGoalCard component**: Individual habit goal display cards
  - Days remaining countdown with fire emoji
  - Win/Lose XP stakes system
  - Progress bar with custom habit colors
  - Status indicators (active/won/lost) with icons
  - Victory/Defeat final status screens
- **Habits page tabs system**:
  - Month view: Grid display of all active habits with contribution calendars
  - Agenda view: Today's checklist for quick daily completion
  - Goals view: Detailed goal cards showing progress and stakes
- **Habit CRUD functionality**:
  - Create habits with custom name, icon, color, goal days, win/lose XP
  - Delete habits from tracking
  - Mark daily completion with toggle
  - Complete habits (won/lost) with XP rewards/penalties
- **Habit data structure** in storage.ts:
  - Habit interface with completionGrid (date-based tracking)
  - Status tracking (active/won/lost)
  - Start/end date tracking
  - Storage methods for persistence
- **Visual customization**:
  - 10 emoji icons to choose from
  - 5 color options for habit themes
  - Custom XP stakes for winning/losing

### Changed
- Updated storage.ts with Habit interface and storage methods
- Enhanced Habits.tsx from placeholder to full implementation
- Added HabitGrid.tsx for contribution grid visualization
- Added HabitGoalCard.tsx for goal tracking cards

## [1.1.2] - 2025-11-27

### Fixed
- Corrected quest AI to use the refined selected stat in quest rewards instead of the raw model label

## [1.1.1] - 2025-11-27

### Fixed
- Refined quest stat selection so AI no longer defaults everything to Sense
  - Combines zero-shot model predictions with the previous keyword-based rules
  - Falls back to keyword logic when confidence is low or when AI suggests Sense but the text clearly matches another stat

## [1.1.0] - 2025-11-27

### Added
- **AI-Powered Quest Analysis**: Browser-based AI using Hugging Face Transformers for intelligent quest categorization
  - Uses MobileBERT zero-shot classification model that runs entirely in the browser
  - No API keys required, completely free, works offline
  - Significantly improved accuracy in determining appropriate stats (e.g., "Watch 6 lectures" now correctly assigns intelligence)
  - Analyzes quest context, difficulty indicators, and duration for nuanced stat and XP calculations
  - Confidence-based scoring ensures accurate stat assignment
  - Falls back to improved keyword matching if AI fails
  - Model lazy loads only when needed to minimize initial load time
- New `src/lib/questAI.ts` service for AI-powered quest analysis
- Dependency: `@huggingface/transformers` for browser-based ML capabilities

### Changed
- Quest input now analyzes on blur (after typing) instead of during typing for better performance
- Added loading state with visual feedback ("🤖 AI is analyzing your quest...") during analysis
- Updated placeholder text to encourage natural language descriptions
- Enhanced tip text to reflect AI-powered analysis capabilities

### Technical Details
- Model runs using WebAssembly (WASM) for cross-browser compatibility
- Supports multiple stat categories with contextual keyword mapping
- Implements difficulty and duration multipliers for dynamic XP calculation

## [1.0.0] - 2025-11-27

### Added
- **Cinzel Font Integration**: Added imperial-style Cinzel font from Google Fonts for an authentic Solo Leveling aesthetic
- **Font Family Configuration**: Added Cinzel, Rajdhani, and Orbitron to Tailwind config for consistent typography across the app
- **Streak System**: Complete streak tracking system that rewards consecutive daily quest completion
  - Tracks current streak and longest streak achieved
  - Awards 100 bonus XP for every 7-day streak milestone
  - Visual effects: glowing animated cards when streak ≥7 days, pulsing fire icon when streak ≥3 days
  - Automatic validation on all quests completion
  - Toast notifications for streak bonuses and new records
  - Persistent storage in localStorage
- **Streak Data Interface**: New `StreakData` interface in storage utilities
  - `currentStreak`: Number of consecutive days with all quests completed
  - `longestStreak`: Personal best streak record
  - `lastCompletionDate`: ISO date string of last full completion
  - `totalRewards`: Accumulated bonus XP from streak milestones
- **Enhanced Progress Dashboard**: Added 4-card grid showing Progress, Current Streak, Best Streak, and Total XP
- **CHANGELOG.md**: Created this file to track all project changes

### Changed
- **Streamlined Quest Creation**: Fully automatic quest generation - users only describe the quest
  - Removed manual input fields for name, XP reward, and stat configuration
  - System automatically analyzes description and determines optimal rewards
  - Clean, simplified dialog with auto-generated quest preview
  - Keywords detection for intelligent reward calculation (study, workout, meditate, difficult, easy, etc.)
  - Edit mode retained for updating existing quests
- **Typography Enhancement**: Applied Cinzel font to main headings and buttons for imperial aesthetic
- **Quest Dialog UI**: Redesigned with cleaner layout showing system analysis results
- **Streak Cards**: Enhanced with conditional styling and animations based on streak length

### Technical Details
- Updated `index.html` with Cinzel font CDN link
- Extended `tailwind.config.ts` with font family definitions
- Enhanced `storage.ts` with `getStreak()` and `setStreak()` methods
- Modified `Quests.tsx` with automatic streak checking on quest completion
- Added `Zap` icon from lucide-react for UI enhancements
- Fixed TypeScript build errors in `chart.tsx` component for proper type inference
