
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Clan Urban | Fresh Meat, Chicken, Mutton & Seafood",
    template: "%s | Clan Urban",
  },

  description:
    "Discover Clan Urban Private Limited, a fresh meat and non-vegetarian food brand focused on chicken, mutton, fish and seafood.",

  keywords: [
    "Clan Urban",
    "fresh meat",
    "fresh chicken",
    "fresh mutton",
    "fresh fish",
    "seafood",
    "non vegetarian food",
  ],

  openGraph: {
    type: "website",
    siteName: "Clan Urban",
    title: "Clan Urban | Fresh Meat & Non-Vegetarian Food",
    description:
      "Explore chicken, mutton, fish and seafood with Clan Urban.",
  },

  icons: {
    icon: "/images/icon-logo.png",
    shortcut: "/images/icon-logo.png",
    apple: "/images/icon-logo.png",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
