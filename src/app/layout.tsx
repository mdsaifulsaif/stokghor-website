import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StockGhor: inventory, POS and accounts for retail shops",
  description: "Sales, stock, warranty, instalments and accounts for retail shops, in one simple system.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* turn on entrance animations before first paint; switch them off again if the page script never runs */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('anim');setTimeout(function(){if(!window.__rv)document.documentElement.classList.remove('anim')},4000)",
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+Bengali:wght@500;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
