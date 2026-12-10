import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-bricolage",
});

export const metadata: Metadata = {
  title: "Draftleaf — Write Offline. Publish in 3D. Connect With Readers.",
  description:
    "Draftleaf is the mobile writing studio and 3D book platform for authors and readers. Draft offline, refine with AI, design custom hardcovers, and earn reader support.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={bricolage.variable}>
      <body className="font-[family-name:var(--font-bricolage)] antialiased selection:bg-[#059669]/20 selection:text-[#047857]">
        {children}
      </body>
    </html>
  );
}
