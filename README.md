# TypeVelocity ⚡

**Master Your Speed. Measure Your Precision.**

A minimalist, professional typing speed test application with a sleek black & white design. Built with Next.js (App Router), TypeScript, Tailwind CSS, and ShadCN UI.

## Features

- ⏱️ **Countdown Timer**: 3-second countdown before test starts
- 📊 **Live Statistics**: Real-time WPM (Words Per Minute) and accuracy calculation
- 📝 **Random Sentences**: Fetches random quotes from an API (with fallback)
- 🎨 **Visual Feedback**: Bold black & white character highlighting
- 🏆 **Results Dashboard**: Comprehensive statistics with personal best tracking
- 💾 **Session Analytics**: Tracks tests completed and best scores
- ⌨️ **Keyboard Shortcuts**: ESC to reset, SPACE to start, TAB to focus
- 🌓 **Dark Mode**: Seamless light/dark theme toggle
- 🎯 **Modern UI**: Minimalist black & white interface with bold typography
- 📱 **Responsive Design**: Optimized for all screen sizes

## Project Structure

```
typing/
├── app/
│   ├── api/
│   │   └── sentences/
│   │       └── route.ts          # API route for fetching random sentences
│   ├── globals.css                # Global styles with black & white theme
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Main page component
├── components/
│   ├── ui/
│   │   └── button.tsx             # ShadCN Button component
│   ├── typing-test.tsx            # Main typing test component with keyboard shortcuts
│   ├── results-screen.tsx         # Results display with session stats
│   └── theme-toggle.tsx           # Dark/light mode toggle
├── hooks/
│   └── use-typing-test.ts         # Custom hook for typing test logic
├── lib/
│   ├── typing-utils.ts            # WPM, accuracy, and character analysis utilities
│   ├── storage.ts                 # localStorage utilities for best scores
│   └── utils.ts                   # General utilities (cn function)
├── package.json
├── tsconfig.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, pnpm, or bun package manager

### Installation

1. **Install dependencies:**

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. **Run the development server:**

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. **Open your browser:**

Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

### Build for Production

```bash
npm run build
npm start
```

## How to Use

1. **Start the Test**: Click "START TEST" button or press SPACE
2. **Countdown**: Wait for the 3-second countdown to finish
3. **Type**: Type the displayed text as quickly and accurately as possible
4. **View Results**: After completing the text, view your comprehensive statistics
5. **Try Again**: Click "Try Again" to start a new test with a different sentence

### Keyboard Shortcuts

- **SPACE** - Start the test (when idle)
- **ESC** - Reset the current test
- **TAB** - Focus on the input area
- **Theme Toggle** - Click the moon/sun icon in the top-right corner

## Features Explained

### WPM Calculation
Words Per Minute is calculated using the standard formula: `(characters typed / 5) / time in minutes`

### Accuracy Calculation
Accuracy is calculated as: `(correct characters / total characters) × 100`

### Character Highlighting
- **Black/White**: Correctly typed characters (adapts to theme)
- **Inverted**: Incorrectly typed characters (white on black / black on white)
- **Gray**: Characters not yet typed
- **Strikethrough**: Extra characters typed

### Statistics Tracking
- **Personal Best**: Your highest WPM score is saved and displayed
- **Tests Completed**: Total number of tests taken in your session
- **New Record Badge**: Bold notification when you beat your personal best
- **Session Persistence**: All stats are saved in localStorage

## API Integration

The app fetches random sentences from the [Quotable API](https://quotable.io). If the API is unavailable, it falls back to predefined sentences.

To customize the API endpoint, edit `app/api/sentences/route.ts`.

## Design Philosophy

**TypeVelocity** embraces a minimalist black & white aesthetic, focusing on:
- **Clarity**: High contrast for optimal readability
- **Speed**: Zero distractions, pure functionality
- **Precision**: Bold typography and clean layout
- **Accessibility**: Works perfectly in any lighting condition

## Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **ShadCN UI** - High-quality component library
- **Lucide React** - Icon library
- **React Hooks** - Custom hooks for state management

## Customization

### Change Countdown Duration

Edit `components/typing-test.tsx` and modify the `countdownSeconds` prop:

```tsx
<useTypingTest
  targetText={targetText}
  countdownSeconds={5} // Change from 3 to 5 seconds
  onFinish={handleFinish}
/>
```

### Change API Source

Edit `app/api/sentences/route.ts` to use a different API or return different sentences.

### Styling

The app uses a strict black & white color palette with Tailwind CSS:
- `app/globals.css` - Black & white theme variables, custom animations
- Component files - Consistent monochrome styling
- Dark mode automatically inverts the color scheme

## Development

### Linting

```bash
npm run lint
```

### Project Structure

- **Components**: Reusable UI components in `components/`
- **Hooks**: Custom React hooks in `hooks/`
- **Utilities**: Helper functions in `lib/`
- **API Routes**: Server-side API endpoints in `app/api/`

## License

This project is open source and available for personal and commercial use.

## Contributing

Feel free to submit issues, fork the repository, and create pull requests for any improvements.
