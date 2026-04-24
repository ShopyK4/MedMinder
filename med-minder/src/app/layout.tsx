import "./globals.css";

export const metadata = {
  title: "Landing page",
  description: "Welcome to our landing",
  keywords: "Landing, page, example",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
