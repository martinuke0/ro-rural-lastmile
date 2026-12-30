import './globals.css';

export const metadata = {
  title: 'RO Rural Last-Mile',
  description: 'Livrări locale în orașe mici și zone rurale',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <body>
        <header className="bg-emerald-700 text-white">
          <div className="max-w-4xl mx-auto px-4 py-3 flex justify-between">
            <span className="font-bold text-lg">RO Last-Mile</span>
            <nav className="space-x-4">
              <a href="/">Joburi</a>
              <a href="/post">Postează livrare</a>
            </nav>
          </div>
        </header>
        <main className="max-w-4xl mx-auto px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
