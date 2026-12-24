
import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

export const metadata: Metadata = {
  title: {
    default: "Ashritha Chit Funds | Financial Clarity, By Design",
    template: "%s | Ashritha Chit Funds",
  },
  description:
    "Explore how chit funds work through Ashritha's interactive financial education experience and Live Ledger.",
  keywords: [
    "Ashritha Chit Funds",
    "Chit Fund Education",
    "Live Financial Ledger",
    "Financial Awareness",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
