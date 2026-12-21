This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## 🎨 Material UI Integration

This project includes Material UI (MUI) integration with Next.js App Router:

### Key Features
- **AppRouterCacheProvider**: Collects MUI System CSS on the server, ensuring styles are appended to `<head>` and not rendered in `<body>` (fixes [mui/material-ui#26561](https://github.com/mui/material-ui/issues/26561))
- **Roboto Font Optimization**: Integrated with Next.js font optimization for proper MUI typography letter-spacing
- **Geist + Roboto**: Both fonts combined - Geist (original) + Roboto (MUI-optimized)

### Configuration
The integration is configured in `app/layout.tsx`:
- `AppRouterCacheProvider` wraps the `<body>` element
- `Roboto` font from `next/font/google` with weights 300, 400, 500, 700
- Combined className: `${geistSans.variable} ${geistMono.variable} ${roboto.className} h-full antialiased`

### Using MUI Components
```tsx
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';

<Button variant="contained">Click me</Button>
<TextField label="Input" />
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
