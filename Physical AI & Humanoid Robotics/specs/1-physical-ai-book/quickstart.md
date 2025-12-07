# Quickstart Guide: Physical AI Book Development

## Prerequisites

Before starting development on the Physical AI book, ensure you have the following installed:

- **Node.js**: Version 18 or higher (LTS recommended)
- **npm** or **yarn**: Package manager (npm comes with Node.js)
- **Git**: Version control system
- **Code Editor**: VS Code or similar with Markdown support

## Setup Instructions

### 1. Install Node.js and Package Manager

Download and install the latest LTS version of Node.js from [nodejs.org](https://nodejs.org/). This will include npm by default.

Verify installation:
```bash
node --version
npm --version
```

### 2. Create Docusaurus Project

Initialize a new Docusaurus project:

```bash
npx create-docusaurus@latest physical-ai-book classic
cd physical-ai-book
```

### 3. Project Structure Setup

After creating the project, your directory should look like this:

```
physical-ai-book/
├── blog/                 # Blog posts (optional)
├── docs/                 # Documentation files
│   └── intro.md
├── src/
│   ├── components/       # Custom React components
│   ├── css/              # Custom styles
│   └── pages/            # Additional static pages
├── static/               # Static files (images, PDFs, etc.)
├── docusaurus.config.js  # Main Docusaurus configuration
├── package.json          # Project dependencies
├── sidebars.js           # Sidebar navigation configuration
└── yarn.lock
```

### 4. Configure Docusaurus

Update `docusaurus.config.js` with your book's metadata:

```javascript
// docusaurus.config.js
module.exports = {
  title: 'Physical AI: From Theory to Practice',
  tagline: 'A comprehensive guide to embodied intelligence and humanoid robotics',
  favicon: 'img/favicon.ico',

  url: 'https://your-book-domain.com',
  baseUrl: '/',

  organizationName: 'your-org',
  projectName: 'physical-ai-book',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/your-org/physical-ai-book/edit/main/',
        },
        blog: false, // Disable blog if not needed
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],
};
```

### 5. Create Book Structure

Create the directory structure for your chapter and lessons:

```bash
mkdir -p docs/chapter-1
touch docs/chapter-1/index.md
touch docs/chapter-1/lesson-1.md
touch docs/chapter-1/lesson-2.md
touch docs/chapter-1/lesson-3.md
touch docs/chapter-1/lesson-4.md
```

### 6. Update Sidebar Configuration

Edit `sidebars.js` to include your book structure:

```javascript
// sidebars.js
module.exports = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Chapter 1: Introduction to Physical AI',
      items: [
        'chapter-1/index',
        'chapter-1/lesson-1',
        'chapter-1/lesson-2',
        'chapter-1/lesson-3',
        'chapter-1/lesson-4',
      ],
    },
  ],
};
```

### 7. Start Development Server

Run the development server to see your changes in real-time:

```bash
npm run start
```

This will start the server at `http://localhost:3000`.

### 8. Create Lesson Content

Create content for each lesson with proper frontmatter:

```markdown
---
title: 'Lesson 1: Foundations of Physical AI'
description: 'Understanding the core concepts of embodied intelligence'
sidebar_position: 1
---

# Foundations of Physical AI

## Learning Objectives

- Understand what Physical AI is
- Learn about embodied intelligence principles
- Explore the relationship between AI and robotics

## Content

[Your lesson content here with proper Markdown formatting]

## Hands-On Exercise

Try implementing your first Physical AI concept...
```

### 9. Add Custom Components (Optional)

Create custom components in `src/components/` for specialized educational elements like exercises, callouts, or interactive elements.

### 10. Build for Production

When ready to deploy, build the static site:

```bash
npm run build
```

The output will be in the `build/` directory.

## Development Workflow

1. **Start server**: `npm run start`
2. **Edit content**: Modify Markdown files in `docs/`
3. **Preview changes**: Automatically updated in browser
4. **Commit changes**: Use Git to track changes
5. **Build & deploy**: Run `npm run build` and deploy the `build/` folder

## Common Commands

- `npm run start`: Start development server
- `npm run build`: Build static site for production
- `npm run serve`: Serve the built site locally
- `npm run deploy`: Deploy to GitHub Pages (if configured)

## Troubleshooting

- If you encounter package issues, run `npm install` to refresh dependencies
- For cache-related problems, try `npm run clear` to clear Docusaurus cache
- Check the Docusaurus documentation at [docusaurus.io](https://docusaurus.io) for additional help