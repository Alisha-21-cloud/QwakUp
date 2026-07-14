import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "QwakUp Interior Studio",
  description: "Transform your architectural visions into stunning photorealistic visualizations.",
};

import "./globals.css"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Load the exact original CSS bundle */}
        <link rel="stylesheet" href="/assets/index-CSizO-ia.css" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}