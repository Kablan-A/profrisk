import type { Metadata } from "next"
import type { ReactNode } from "react"
import "./styles.css"

const title = "ПРОФРИСК — лабораторные исследования условий труда"
const description =
  "Инструментальные измерения условий труда и оценка производственных факторов. Испытательная лаборатория ТОО «Lux Cleaner Company», Алматы."

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title,
  description,
  icons: { icon: "/favicon.png" },
  openGraph: {
    title,
    description,
    type: "website",
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  )
}
