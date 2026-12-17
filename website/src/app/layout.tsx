import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "POLYGON — Any Language. Any Direction.",
  description:
    "Universal code translation and verification infrastructure. Translate across six languages with a shared IR and evidence-first verification.",
  applicationName: "POLYGON",
  keywords: ["code translation", "compiler", "universal IR", "verification", "developer tools"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
