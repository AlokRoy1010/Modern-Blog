import "./globals.css";

export const metadata = {
  title: "The Daily Edit — Stories for curious minds",
  description: "Thoughtful stories on creativity, culture, travel and everyday life.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
