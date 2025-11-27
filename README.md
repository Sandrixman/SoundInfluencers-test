# Test Task - Animated Loader & Glass Effect

This project demonstrates two UI components created as part of a test assignment:
1. **Animated Loading Component** - Frame-based sound wave loader with vertical centering
2. **Glass Effect Component** - Frosted glass effect overlay on text

## Technologies Used
- React 18
- TypeScript
- SCSS
- Vite

## Installation

```bash
npm install
```

## Running the Project

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Features

### Part 1: Animated Loader
- 9 vertical bars animated in sequence (sound wave effect)
- Bars are vertically centered (`align-items: center`)
- Frame-based animation with 90ms intervals
- Gradient colors matching Figma design

### Part 2: Glass Effect
- Text "це моє тестове" with frosted glass overlay
- `backdrop-filter: blur(10px)` for glass effect
- Glass covers top 50% of text
- Purple gradient background

## Component Structure

```
src/
├── components/
│   ├── Loader.tsx       # Animated loader component
│   ├── Loader.scss      # Loader styles
│   ├── GlassEffect.tsx  # Glass effect component
│   └── GlassEffect.scss # Glass effect styles
├── App.tsx              # Main app with view switcher
└── App.css              # App styles
```

## Switching Between Components

Use the buttons at the top of the page to switch between:
- **Part 1: Loader** - View the animated loading component
- **Part 2: Glass Effect** - View the glass effect component

## Design Reference

Design based on Figma: [Test Task](https://www.figma.com/design/RHPXeVoYXIr2JI3Y9gvEAT/Test-Task?node-id=0-1&t=7RPWtQtCIDZDEvLw-1)
