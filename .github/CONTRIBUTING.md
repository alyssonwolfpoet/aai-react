# Contributing to the Next.js + Material UI Project

## 🛠️ Development Setup

### Prerequisites
- Node.js 18+ (or use nvm to manage versions)
- npm, pnpm, or yarn
- Git

### 1. Install Dependencies
```bash
npm install
# or
pnpm install
# or
yarn install
```

### 2. Run Development Server
```bash
npm run dev
# or
pnpm dev
```

The server will start at `http://localhost:3000`

### 3. Git Workflow
```bash
# Create a branch
git checkout -b feature/nova-funcionalidade

# Make your changes
# ...

# Commit with descriptive message
git commit -m "feat: description of the change"

# Push to origin
git push origin feature/nova-funcionalidade

# Open Pull Request
```

## 📁 Project Structure

```
aai-react/
├── app/                    # App Router (Next.js 16)
│   ├── layout.tsx          # Root layout with MUI Cache Provider & fonts
│   └── page.tsx            # Home page
├── eslint.config.mjs       # ESLint configuration
├── next.config.ts          # Next.js configuration
├── package.json            # Dependencies and scripts
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
├── public/                 # Static assets
└── README.md               # Project documentation
```

## 🎨 Material UI Integration

### Key Changes
- **AppRouterCacheProvider**: Wraps `<body>` to collect MUI System CSS on server
- **Roboto Font**: Integrated with Next.js font optimization
- **Geist + Roboto**: Both fonts combined in `<html className>`

### Important Notes
- The `AppRouterCacheProvider` fixes issue #26561 - ensures MUI styles go to `<head>`, not `<body>`
- Roboto font weights: 300, 400, 500, 700
- Display strategy: `swap` for optimal performance
- Combined className: `${geistSans.variable} ${geistMono.variable} ${roboto.className} h-full antialiased`

### Adding New MUI Components
```tsx
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';

// Use as regular React components
<Button variant="contained">Click me</Button>
<TextField label="Input" />
```

## 🔧 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## 📝 Code Style

- Use TypeScript for all new code
- Follow existing ESLint configuration
- Components in `app/` use Tailwind CSS classes
- Keep components small and focused
- Use functional components with hooks

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
# Connect repository to Vercel
# Automatic deployments on push to main
```

### Other Platforms
```bash
npm run build
# Export output and deploy to your preferred platform
```

## 🆘 Getting Help

- Check the [Next.js Documentation](https://nextjs.org/docs)
- [Material UI Docs](https://mui.com/)
- Open an issue in the repository
- Discuss in discussions

## 📦 Adding Dependencies

```bash
# For MUI components
npm install @mui/material @mui/icons-emotion

# For specific integrations
npm install @mui/material-nextjs

# For development tools
npm install -D eslint prettier
```