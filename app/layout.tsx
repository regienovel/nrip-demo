import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NRIP — National Revenue Intelligence Platform",
  description:
    "Ghana's unified, Ghanaian-led, AI-augmented revenue platform. One platform, one spine, every agency. Transparent. Auditable. Citizen-appealable.",
  metadataBase: new URL("https://nrip-demo.vercel.app"),
  openGraph: {
    title: "NRIP — National Revenue Intelligence Platform",
    description: "Ghana's unified AI-augmented revenue platform.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <div className="demo-watermark">DEMO · SYNTHETIC DATA</div>
      </body>
    </html>
  );
}
