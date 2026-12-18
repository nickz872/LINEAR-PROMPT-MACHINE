import "./globals.css";

export const metadata = {
  title: "Lineator Prompt Machine",
  description: "Milestone 1 foundation is live.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
