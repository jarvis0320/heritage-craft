import './globals.css'

export const metadata = {
  title: 'Heritage & Craft | Japan Premium',
  description: 'Source authentic Japanese craft — curated, verified, and presented for discerning clients.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
