import "./globals.css";
import React from "react";
import RootLayoutClient from "../components/Layout";

export const metadata = {
  title: "Social media Dashboard",
  description: "Mini dashboard UI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <RootLayoutClient>{children}</RootLayoutClient>
      </body>
    </html>
  );
}
