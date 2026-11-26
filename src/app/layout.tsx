import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YatraaMitra | Your Trusted Travel Partner",
  description: "Explore holiday packages and connect with YatraaMitra, your travel partner in Nizamabad, Telangana.",
  icons: {
    icon: "/images/yatraamitra-app-icon.png",
    apple: "/images/yatraamitra-app-icon.png"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
