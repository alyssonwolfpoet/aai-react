# 📚 Documentation for aai-react Project

## Material UI + Next.js Integration Guide

Based on Material UI v9 and Next.js 16.5.3 (App Router)

---

## 🎯 Quick Start Checklist

### ✅ Already Implemented in Your Project:

1. **AppRouterCacheProvider** in `app/layout.tsx`
   - Import: `import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";`
   - Wraps `<body>` to collect MUI System CSS on server
   - Fixes issue #26561 (styles go to `<head>`, not `<body>`)

2. **Roboto Font Optimization** in `app/layout.tsx`
   - Import: `import { Roboto } from "next/font/google";`
   - Config: `weight: ["300", "400", "500", "700"]`, `subsets: ["latin"]`, `display: "swap"`
   - ClassName added to `<html>`: `${geistSans.variable} ${geistMono.variable} ${roboto.className} h-full antialiased`

3. **Material UI Login Page** at `app/login/page.tsx`
   - Email/password form with MUI components
   - Error handling and loading state
   - Ready to connect to FastAPI `/api/auth/login`

4. **Welcome Page** at `app/page.tsx`
   - Landing page with app description
   - Login CTA button
   - Vercel deploy link

5. **AI Documentation Reference** `.ai-docs.md`
   - Project-specific guidelines
   - Common errors and fixes
   - Component usage patterns

---

## 📖 Official Documentation Sections

### 1. App Router (Recommended) - YOUR CURRENT SETUP

#### Dependencies
```bash
npm install @mui/material-nextjs @emotion/cache
# or
pnpm add @mui/material-nextjs @emotion/cache
```

#### Root Layout (`app/layout.tsx`)
```typescript
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { Roboto } from "next/font/google";
import { Geist, Geist_Mono } from "next/font/google";

// Roboto configuration
const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
});

// Geist configuration (already in your project)
const geistSans = Geist({ /* ... */ });
const geistMono = Geist_Mono({ /* ... */ });

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${roboto.className} h-full antialiased`}>
      <body>
        <AppRouterCacheProvider>{children}</AppRouterCacheProvider>
      </body>
    </html>
  );
}
```

#### Optional Custom Cache
```typescript
<AppRouterCacheProvider options={{ key: 'css' }}>
  {children}
</AppRouterCacheProvider>
```

#### URL-driven UI with Suspense
```typescript
// Keep page.tsx as server component
// Wrap client subtree (Table, Tabs, TextField) inside Suspense
<Suspense fallback={<OrdersToolbarFallback />}>
  <OrdersToolbar />
</Suspense>
```

**Important**: Never use `fallback={null}` for UI that occupies layout space.

---

### 2. Pages Router (Alternative)

#### Dependencies
```bash
npm install @mui/material-nextjs @emotion/cache @emotion/server
```

#### `_document.tsx`
```typescript
import { DocumentHeadTags, documentGetInitialProps } from "@mui/material-nextjs/v15-pagesRouter";

export default function MyDocument(props) {
  return (
    <Html lang="en">
      <Head>
        <DocumentHeadTags {...props} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

MyDocument.getInitialProps = async (ctx) => {
  const finalProps = await documentGetInitialProps(ctx);
  return finalProps;
};
```

#### `_app.tsx`
```typescript
import { AppCacheProvider } from "@mui/material-nextjs/v15-pagesRouter";

export default function MyApp(props) {
  return (
    <AppCacheProvider {...props}>
      <Head>
        ...
      </Head>
      ...
    </AppCacheProvider>
  );
}
```

#### Custom Cache with Cascade Layers
```typescript
import { createEmotionCache } from "@mui/material-nextjs/v15-pagesRouter";

const clientCache = createEmotionCache({ enableCssLayer: true });

export default function MyApp({ emotionCache = clientCache }) {
  return (
    <AppCacheProvider emotionCache={emotionCache}>
      <Head>...</Head>
      ...
    </AppCacheProvider>
  );
}
```

---

### 3. Fonts (`next/font`)

#### Roboto (Default MUI Font) - YOUR CURRENT SETUP

**⚠️ Critical**: Never set `typography.fontFamily` to `var(--font-roboto)` in theme.

```typescript
// ✅ CORRECT (your project)
import { Roboto } from "next/font/google";

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
});

// Add to <html> className
className={`${geistSans.variable} ${geistMono.variable} ${roboto.className} h-full antialiased`}
```

```typescript
// ❌ WRONG (don't do this)
createTheme({
  typography: {
    fontFamily: 'var(--font-roboto)', // Removes letter-spacing!
  },
});
```

#### Custom Fonts

```typescript
// App Router
import { Inter } from "next/font/google";
import { ThemeProvider } from "@mui/material/styles";
import { createTheme } from "@mui/material/styles";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const theme = createTheme({
  typography: {
    fontFamily: "var(--font-inter)",
  },
});

// Usage
<html lang="en" className={inter.variable}>
  <body>
    <AppRouterCacheProvider>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </AppRouterCacheProvider>
  </body>
</html>
```

---

### 4. CSS Theme Variables and SSR

```typescript
// Enable CSS variables
const theme = createTheme({
  cssVariables: true,
});

// Add to <html> for SSR flicker prevention
suppressHydrationWarning={true} // when using colorSchemes
```

---

### 5. CSS Layers (with Tailwind/CSS Modules)

```typescript
// In AppRouterCacheProvider
<AppRouterCacheProvider options={{ enableCssLayer: true }}>
  {children}
</AppRouterCacheProvider>
```

Wraps MUI output in `@layer mui` so anonymous layers can override as intended.

---

### 6. Next.js Link and `component` prop

**Next.js v16 Issue**: Passing `next/link` directly to MUI `component` prop triggers:
> "Functions cannot be passed directly to Client Components"

**Fix**: Create wrapper component

```tsx
// src/components/Link.tsx
'use client';
import Link, { LinkProps } from 'next/link';
export default Link;
```

Then use:
```tsx
import Link from '../components/Link';

// In Button or other MUI component
<Button component={Link} href="/about" variant="contained">
  Go to About Page
</Button>
```

**Important**: Replace `import Link from 'next/link'` with `import Link from '../components/Link'` in page components.

---

### 7. Other Styling Solutions

If combining MUI with Tailwind CSS, CSS Modules, or other global CSS:

```typescript
<AppRouterCacheProvider options={{ enableCssLayer: true }}>
  {children}
</AppRouterCacheProvider>
```

---

## 🔍 Project-Specific Documentation

### `.ai-docs.md` - AI Agent Reference

Created for this project with:
- Material UI + Next.js integration guidelines
- Common errors catalog (including `Container is not defined` fix)
- Server vs Client Component patterns
- Version-matched documentation references
- Quick verification commands

### `.github/CONTRIBUTING.md` - Developer Guide

- Development setup instructions
- Project structure overview
- Material UI integration details
- Available scripts table
- Code style guidelines
- Deployment guide

### `README.md` - Project Documentation

- Updated with MUI integration section
- Getting started guide
- Deployment documentation

---

## 🚨 Common Errors & Fixes (Your Project)

### Error: `ReferenceError: Container is not defined`
**Location**: `app/page.tsx:7`
**Cause**: `Container` from `@mui/material` not imported or used incorrectly in Server Component
**Fix** (already applied): Replace `Container` with `Box` from `@mui/material`, or import `Container` properly

### Error: MUI styles in `<body>` instead of `<head>`
**Cause**: Missing `AppRouterCacheProvider` in `app/layout.tsx`
**Fix** (already applied): Added `<AppRouterCacheProvider>{children}</AppRouterCacheProvider>` wrapping `<body>`

### Error: Typography letter-spacing not working
**Cause**: Setting `fontFamily: 'var(--font-roboto)'` in theme
**Fix** (already applied): Using Roboto via `next/font/google` with exact `className` on `<html>`

### Error: "Functions cannot be passed directly to Client Components"
**Cause**: Passing `Link` from `next/link` directly to MUI `component` prop
**Fix**: Create wrapper component at `src/components/Link.tsx` with `'use client'` directive

---

## 📦 Dependencies Status

Your project already has these installed ✅:

```json
{
  "@mui/material-nextjs": "^9.6.0",
  "@emotion/cache": "^11.14.0",
  "next": "16.5.3",
  "react": "19.3.1",
  "react-dom": "19.3.1"
}
```

---

## 🛠️ Verification Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Check for build errors
npm run build 2>&1 | findstr "Error|ReferenceError"

# View version-matched docs
# Open: node_modules/next/dist/docs/llms.txt

# Check MCP server (built-in during dev)
# Visit: http://localhost:3000/_next/mcp

# View AI docs reference
# Open: .ai-docs.md
```

---

## 📝 Recent Changes

| Date | Change | Files |
|------|--------|-------|
| 2026-12-21 | Initial MUI integration (AppRouterCacheProvider + Roboto) | `app/layout.tsx` |
| 2026-12-21 | Login page + welcome screen | `app/login/page.tsx`, `app/page.tsx` |
| 2026-12-21 | Documentation updates | `README.md`, `.github/CONTRIBUTING.md`, `.ai-docs.md`, `DOCUMENTATION.md` |
| 2026-12-21 | Git commits with proper messages | All commits pushed to remote |

---

## 🆘 Need Help With?

1. **Connect login form to FastAPI** - Uncomment `handleLogin` in `app/login/page.tsx` and configure the fetch call to your backend

2. **Add protected routes** - Implement auth middleware that redirects unauthenticated users to `/login`

3. **Implement RAG functionality** - Connect document upload to the FastAPI backend with vector search

4. **Add more MUI components** - Follow the patterns in this documentation for consistent integration

5. **Custom theming** - Use the CSS theme variables section for advanced customization

---

*Documentation generated from Material UI v9 skills repository + project-specific additions*
*Last updated: 2026-12-21*