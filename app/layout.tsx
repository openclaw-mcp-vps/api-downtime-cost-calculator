import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'API Downtime Cost Calculator',
  description: 'Calculate revenue lost from API downtime. Monitor uptime and quantify business impact instantly.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="492b4d48-3d32-40d8-aad9-ff19a6124e59"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
