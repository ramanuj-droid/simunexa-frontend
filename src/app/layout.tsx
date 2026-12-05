import "./globals.scss";

export const metadata = {
  title: "SimuNexa | Interactive Engineering Learning",
  description:
    "Learn engineering through interactive simulations, practical experiments, and visual learning experiences.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}