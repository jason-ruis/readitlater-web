import { Octokit } from '@octokit/rest';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const OWNER = 'jason-ruis';
const REPO = 'readitlaterinbox';

async function fetchArticles() {
  // Use GitHub Actions token or personal token
  const token = process.env.GITHUB_TOKEN;

  if (!token) {
    console.error('GITHUB_TOKEN environment variable is required');
    console.error('For local development, set it with: export GITHUB_TOKEN=your_pat_here');
    process.exit(1);
  }

  const octokit = new Octokit({ auth: token });

  console.log(`Fetching repository contents from ${OWNER}/${REPO}...`);

  const articles = [];

  try {
    // Fetch contents from root directory (flat structure)
    const { data: contents } = await octokit.repos.getContent({
      owner: OWNER,
      repo: REPO,
      path: ''
    });

    // Handle single file response
    const items = Array.isArray(contents) ? contents : [contents];

    for (const item of items) {
      if (item.type === 'file' && item.name.endsWith('.md')) {
        // Fetch file content
        const { data: fileData } = await octokit.repos.getContent({
          owner: OWNER,
          repo: REPO,
          path: item.path
        });

        if (fileData.content) {
          const content = Buffer.from(fileData.content, 'base64').toString('utf-8');
          articles.push({
            path: item.path,
            name: item.name,
            content: content,
            sha: item.sha,
            size: item.size
          });
          console.log(`  Fetched: ${item.path}`);
        }
      }
    }

    // Write to data file
    const outputPath = path.join(__dirname, '..', 'src', 'data', 'articles.json');

    // Ensure directory exists
    const dataDir = path.dirname(outputPath);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    fs.writeFileSync(outputPath, JSON.stringify(articles, null, 2));
    console.log(`\nSuccessfully fetched ${articles.length} articles to ${outputPath}`);

  } catch (error) {
    console.error('Error fetching articles:', error.message);
    if (error.status === 401) {
      console.error('Authentication failed. Please check your GITHUB_TOKEN.');
    } else if (error.status === 403) {
      console.error('Access forbidden. Make sure your token has repo access.');
    } else if (error.status === 404) {
      console.error('Repository not found. Check OWNER and REPO values.');
    }
    process.exit(1);
  }
}

fetchArticles();
