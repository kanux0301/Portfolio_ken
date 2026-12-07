import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, IBM_Plex_Sans, Major_Mono_Display } from 'next/font/google';
import './globals.css';

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const sans = IBM_Plex_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['300', '400', '500', '600'],
  display: 'swap',
});

const display = Major_Mono_Display({
  subsets: ['latin'],
  variable: '--font-display',
  weight: '400',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Kenneth Ajero — Backend Engineer · C# / .NET · Azure · Microservices',
  description:
    'Backend-focused software engineer with 10+ years building business-critical systems in C# / .NET. APIs, microservices, Azure, Kubernetes, Next.js. Open to remote roles.',
  keywords:
    'Kenneth Ajero, Backend Engineer, .NET Developer, C#, ASP.NET Core, Azure, Microservices, Kubernetes, Next.js, React, TypeScript, IoT, Software Engineer, Philippines, Remote',
  authors: [{ name: 'Kenneth Ajero' }],
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Kenneth Ajero — Backend Engineer',
    description: 'Backend-focused software engineer. 10+ years of .NET, cloud microservices, and full-stack delivery. Open to remote roles.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Kenneth Ajero Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kenneth Ajero — Backend Engineer',
    description: 'Backend-focused software engineer. 10+ years of .NET, cloud microservices, and full-stack delivery.',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0E1014',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${mono.variable} ${sans.variable} ${display.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t);}catch(e){}})();",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
