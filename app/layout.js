import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body className="bg-gray-50 font-sans">{children}</body>
    </html>
  );
}
