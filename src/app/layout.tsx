import "./globals.css"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import WhatsAppButton from "./components/WhatsAppButton"

import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "BhaktiBroadcast",
  description: "Make your event eternal through our lens",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-white transition-colors duration-300">

        
        <Navbar />
        <div className="pt-16 min-h-screen bg-slate-950">{children}</div>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
