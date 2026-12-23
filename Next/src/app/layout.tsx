import { readFileSync } from "node:fs"
import { Suspense } from "react"
import type { Metadata } from "next"
import { AppMenu, UserMenu } from "@NamelessLiberty/eleuthia-lib/react"
import { AppProviders } from "../components/app-providers"
import { AppSidebar, AppSidebarProvider, LanguageProvider, SidebarInset, ThemeProvider } from "@NamelessLiberty/hephaestus"
import { sidebarConfig } from "../config/sidebar"
import "./globals.css"

const appConfig = JSON.parse(readFileSync("../nyxis.json", "utf-8")) as {
  next: { port: number }
}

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
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="amoled" suppressHydrationWarning className="h-full font-sans antialiased">
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <LanguageProvider>
            <AppProviders isDev={Bun.env.BUN_ENV === "development"}>
              <AppSidebarProvider initialConfig={sidebarConfig}>
                <Suspense>
                  <AppSidebar
                    header={<AppMenu currentAppId="nyxis" />}
                    footer={<UserMenu />}
                    hiddenRoutes={["/login", "/register", "/oauth"]}
                  />
                </Suspense>
                <SidebarInset>{children}</SidebarInset>
              </AppSidebarProvider>
            </AppProviders>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
