import './globals.css'
import dynamic from 'next/dynamic'
const A11yToggles = dynamic(
  () => import('../components/A11yToggles').then(m => m.A11yToggles),
  { ssr: false } // render this only on the client
)

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="default">
      <body className="font-sans text-base leading-relaxed">
        <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
        <header className="p-4 border-b">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <a className="font-bold" href="/">KDP</a>
            <A11yToggles />
          </div>
        </header>
        <main id="main" className="max-w-full mx-auto">
          {children}
        </main>
        <footer className="max-w-5xl mx-auto p-4 border-t text-sm">
          <div></div>
          <div>© {new Date().getFullYear()} Kansas Democratic Party</div>
        </footer>
      </body>
    </html>
  )
}
