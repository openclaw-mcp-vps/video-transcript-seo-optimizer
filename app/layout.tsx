import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TranscriptSEO – Auto-optimize YouTube transcripts for SEO",
  description: "Extract YouTube video transcripts, identify keyword gaps, and get AI-powered SEO improvement suggestions. Built for YouTube creators with 1K+ subscribers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c514bd39-d683-4cd6-a08b-6204753483e4"></script>
      </head>
      <body style={{ backgroundColor: "#0d1117", color: "#c9d1d9", fontFamily: "system-ui, -apple-system, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
