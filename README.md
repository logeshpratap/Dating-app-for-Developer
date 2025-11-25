# CodeCrush - Developer Dating App

A developer-themed dating app with code snippet messaging features.

## Features Implemented

### BUN-10: Choose a language when pasting code
- Automatic language detection when pasting code
- Language selector dropdown with 16+ programming languages
- Visual language selection with icons
- Positioned near input area for easy access

### BUN-13: Animated reactions below code
- Terminal-style typing animation for reactions
- Dev-themed emoji reactions (🔥, 💻, 🐛, ✨, 🚀, 💡, ❤️, 👏)
- Staggered animation effects
- Auto-cleanup after completion

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **Framer Motion** - Animation library
- **react-syntax-highlighter** - Code syntax highlighting
- **Prism.js** - Syntax highlighting engine

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will open at `http://localhost:3000`

### Build

```bash
npm run build
```

## Usage

1. **Paste Code**: When you paste code into the chat input, the language selector will automatically appear
2. **Select Language**: Choose the appropriate programming language from the dropdown
3. **Send Message**: The code will be formatted with syntax highlighting
4. **React to Code**: Click on emoji reactions below code snippets to see animated terminal-style reactions

## Project Structure

```
src/
├── components/
│   ├── LanguageSelector.jsx      # BUN-10: Language selection
│   ├── LanguageSelector.css
│   ├── AnimatedReaction.jsx       # BUN-13: Animated reactions
│   ├── AnimatedReaction.css
│   ├── CodeSnippet.jsx            # Code display component
│   ├── CodeSnippet.css
│   ├── ChatInterface.jsx          # Main chat component
│   └── ChatInterface.css
├── App.jsx
├── App.css
├── main.jsx
└── index.css
```

## Features

- ✅ Dark theme UI with neon accents
- ✅ Code syntax highlighting
- ✅ Language auto-detection
- ✅ Terminal-style animated reactions
- ✅ Responsive design
- ✅ Copy code functionality

## Linear Issues

- [BUN-10](https://linear.app/bunbutterjam/issue/BUN-10/choose-a-language-when-pasting-code) - Choose a language when pasting code
- [BUN-13](https://linear.app/bunbutterjam/issue/BUN-13/receive-animated-reactions-below-code) - Receive animated reactions below code

