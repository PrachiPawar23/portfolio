export interface BlueprintStep {
  id: string;
  label: string;
  title: string;
  summary: string;
  filename?: string;
  code: string;
}

export const ANGULAR_BLUEPRINT_STEPS: BlueprintStep[] = [
  {
    id: 'cli',
    label: '1. Create Project',
    title: 'Scaffold Angular 19+ with SCSS & Standalone Sections',
    summary:
      'Run these commands in your terminal to initialize a clean Angular workspace with SCSS styling and generate each portfolio section as an isolated standalone component.',
    filename: 'terminal',
    code: `# 1. Install or update Angular CLI
npm install -g @angular/cli

# 2. Create project with SCSS and no SSR overhead (ideal for GitHub Pages)
ng new prachi-portfolio --style=scss --routing --ssr=false
cd prachi-portfolio

# 3. Generate data model and service
ng g interface models/portfolio
ng g service services/portfolio-data

# 4. Generate each section as a standalone component
ng g c layout/navbar
ng g c layout/footer
ng g c sections/hero
ng g c sections/experience
ng g c sections/projects
ng g c sections/skills
ng g c sections/credentials
ng g c sections/contact

# 5. Generate reusable media gallery lightbox component
ng g c shared/media-lightbox`,
  },
  {
    id: 'structure',
    label: '2. Folder Tree',
    title: 'Clean Angular + SCSS Architecture',
    summary:
      'Store all images and videos inside public/assets/projects/ (Angular 17+ serves public/ directly). Keep resume content in a single TypeScript data file so updates take seconds.',
    filename: 'project-tree',
    code: `prachi-portfolio/
├── public/
│   └── assets/
│       ├── Resume_November_2026.pdf
│       └── projects/
│           ├── netroaegis/
│           │   ├── dashboard.webp
│           │   └── demo.mp4
│           ├── pmusha/
│           │   ├── overview.png
│           │   └── rbac-flow.mp4
│           └── android/
│               └── connect-ui.png
├── src/
│   ├── styles/
│   │   ├── _tokens.scss        # Dark obsidian, teal, cyan & purple vars
│   │   └── _mixins.scss        # Responsive breakpoints & hairline cards
│   ├── styles.scss             # Imports _tokens, fonts, global reset
│   └── app/
│       ├── app.component.ts    # Composes all sections
│       ├── models/
│       │   └── portfolio.ts    # Project, MediaItem, Experience types
│       ├── data/
│       │   └── resume.data.ts  # Single source of truth from your resume
│       ├── layout/
│       │   ├── navbar/
│       │   └── footer/
│       ├── sections/
│       │   ├── hero/
│       │   ├── experience/
│       │   ├── projects/
│       │   ├── skills/
│       │   ├── credentials/
│       │   └── contact/
│       └── shared/
│           └── media-lightbox/ # Fullscreen image + <video> viewer`,
  },
  {
    id: 'scss',
    label: '3. SCSS Tokens',
    title: 'Dark Obsidian, Teal/Cyan & Cool Purple Theme',
    summary:
      'Create src/styles/_tokens.scss and import it with @use in src/styles.scss and any component stylesheet for consistent spacing, color contrast, and typography.',
    filename: 'src/styles/_tokens.scss',
    code: `// Color palette (60% canvas / 30% surfaces / 10% accents)
$bg-canvas: #07090d;
$bg-canvas-alt: #0b0f16;
$bg-surface: #10151f;
$border-line: #1f2937;

$text-primary: #eef2f7;
$text-secondary: #a3b1c6;
$text-muted: #6f7f96;

// Accents
$accent-teal: #2dd4bf;
$accent-cyan: #22d3ee;
$accent-purple: #a78bfa;

// Typography
$font-display: 'Outfit', system-ui, sans-serif;
$font-body: 'Plus Jakarta Sans', system-ui, sans-serif;
$font-mono: 'JetBrains Mono', ui-monospace, monospace;

// Radii & motion
$radius-md: 0.75rem;
$radius-lg: 1rem;
$ease-out: cubic-bezier(0.16, 1, 0.3, 1);

// Mixin: subtle single-elevation card
@mixin card-surface {
  background: $bg-surface;
  border: 1px solid $border-line;
  border-radius: $radius-lg;
  transition: border-color 180ms $ease-out, transform 180ms $ease-out;

  &:hover {
    border-color: rgba($accent-teal, 0.35);
    transform: translateY(-2px);
  }
}`,
  },
  {
    id: 'media',
    label: '4. Media Component',
    title: 'Project Data Model & Image/Video Lightbox',
    summary:
      'Model each project with a typed media array supporting images, local MP4/WebM videos, and optional YouTube embeds. Use Angular’s built-in @for / @if control flow.',
    filename: 'src/app/shared/media-lightbox/media-lightbox.component.html',
    code: `// src/app/models/portfolio.ts
export interface ProjectMedia {
  type: 'image' | 'video' | 'embed';
  src: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'AI & Security' | 'Full-Stack' | 'Mobile' | 'Web & Design';
  summary: string;
  stack: string[];
  topics: string[];
  featured?: boolean;
  media: ProjectMedia[];
}

export type CourseStatus = 'completed' | 'in_progress' | 'not_started';

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  status: CourseStatus;
}

<!-- media-lightbox.component.html -->
@if (activeMedia(); as item) {
  <div class="lightbox-backdrop" (click)="close.emit()">
    <div class="lightbox-frame" (click)="$event.stopPropagation()">
      @if (item.type === 'image') {
        <img [src]="item.src" [alt]="item.caption" />
      } @else if (item.type === 'video') {
        <video [src]="item.src" controls autoplay playsinline></video>
      } @else {
        <iframe [src]="safeUrl(item.src)" allowfullscreen></iframe>
      }
      <p class="caption">{{ item.caption }}</p>
    </div>
  </div>
}`,
  },
  {
    id: 'deploy',
    label: '5. Build & Deploy',
    title: 'Publish to GitHub Pages',
    summary:
      'Replace your stale portfolio at prachipawar23.github.io/my-profile by building with the matching base-href and deploying dist/ directly.',
    filename: 'terminal',
    code: `# Install GitHub Pages deployer (one time)
ng add angular-cli-ghpages

# Build for production matching your repository name
ng build --configuration production --base-href=/my-profile/

# Deploy directly to the gh-pages branch
npx angular-cli-ghpages --dir=dist/prachi-portfolio/browser

# Tip: compress demo videos under 15 MB with ffmpeg before committing
ffmpeg -i raw-demo.mov -vcodec libx264 -crf 26 public/assets/projects/netroaegis/demo.mp4`,
  },
];
