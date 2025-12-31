# ReadItLater Web

A web application for reading and managing markdown articles from a GitHub repository. Built with React, TypeScript, and Vite.

## Features

- **Password-protected access** - SHA-256 hashed authentication
- **Article list** - View all articles with swipe gestures
- **Article reader** - Clean markdown rendering with progress tracking
- **Archive & delete** - Swipe actions for managing articles (stored locally)
- **Reading progress** - Track your progress through each article
- **Customizable settings**:
  - Light/Dark/System theme
  - Adjustable font size (12-24pt)
  - Toggle article count display

## Setup

### Prerequisites

- Node.js 20+
- npm or yarn
- GitHub Personal Access Token with `repo` scope

### Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up your GitHub token:
   ```bash
   export GITHUB_TOKEN=your_personal_access_token_here
   ```

3. Fetch articles from the repository:
   ```bash
   npm run fetch-articles
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173)

### Change Password

The default password is the same as ideaspark-web. To set your own password:

1. Generate a SHA-256 hash of your password in the browser console:
   ```javascript
   crypto.subtle.digest('SHA-256', new TextEncoder().encode('yourpassword'))
     .then(h => console.log(Array.from(new Uint8Array(h))
       .map(b => b.toString(16).padStart(2, '0')).join('')))
   ```

2. Replace the `PASSWORD_HASH` constant in [src/components/Login.tsx:7](src/components/Login.tsx#L7)

## Deployment

### GitHub Pages Setup

1. **Create a Personal Access Token**:
   - Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
   - Generate new token with `repo` scope
   - Copy the token

2. **Add GitHub Secret**:
   - Go to your repository settings → Secrets and variables → Actions
   - Create a new secret named `READITLATER_REPO_PAT`
   - Paste your token as the value

3. **Enable GitHub Pages**:
   - Go to repository settings → Pages
   - Source: Deploy from a branch → GitHub Actions

4. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

The app will automatically build and deploy to GitHub Pages. It rebuilds daily at 6 AM UTC to fetch new articles.

## How It Works

### Build-Time Fetching

Articles are fetched from the `jason-ruis/readitlaterinbox` repository at build time:

1. GitHub Actions runs `scripts/fetch-articles.js`
2. Octokit fetches all `.md` files from the repo
3. Content is saved to `src/data/articles.json`
4. Vite builds the static site with baked-in data

### Local State Management

Archive and delete actions are stored in browser localStorage:
- Archived articles are hidden from the list
- Deleted articles are removed from view
- Reading progress is tracked per article
- State persists across sessions but doesn't modify the GitHub repo

To sync state across devices, you would need to add a backend or GitHub API integration.

## Project Structure

```
readitlater-web/
├── .github/workflows/
│   └── deploy.yml              # GitHub Actions deployment
├── scripts/
│   └── fetch-articles.js       # Fetch articles from GitHub
├── src/
│   ├── components/
│   │   ├── Login.tsx           # Authentication
│   │   ├── ArticleList.tsx     # Article list view
│   │   ├── ArticleRow.tsx      # Individual article row
│   │   ├── ArticleReader.tsx   # Article reading view
│   │   └── Settings.tsx        # Settings modal
│   ├── hooks/
│   │   ├── useArticleState.ts  # Article state management
│   │   ├── useSettings.ts      # Settings management
│   │   └── useTheme.ts         # Theme application
│   ├── services/
│   │   ├── articleService.ts   # Article loading/filtering
│   │   └── markdownParser.ts   # Markdown parsing
│   ├── types/
│   │   └── Article.ts          # TypeScript types
│   ├── data/
│   │   └── articles.json       # Generated at build time
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
├── vite.config.ts
└── README.md
```

## Technologies

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Framer Motion** - Swipe gestures
- **react-markdown** - Markdown rendering
- **Octokit** - GitHub API client

## License

MIT
