import type { Metadata } from "next";
import appConfig from "../../../nyxis.json";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:" + appConfig.next.port),
  title: {
    default: "Nyxis",
    template: "Nyxis | %s",
  },
  description: "Self hosted Finance stuff",
  applicationName: "Nyxis",
  manifest: "/site.webmanifest",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Nyxis",
    description: "Self hosted Finance stuff",
    type: "website",
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "Nyxis" }],
  },
  twitter: {
    card: "summary",
    title: "Nyxis",
    description: "Self hosted Finance stuff",
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased font-sans">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
