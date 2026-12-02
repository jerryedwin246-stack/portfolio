import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollProgress from "../components/ScrollProgress";

const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const head = Space_Grotesk({ subsets: ["latin"], variable: "--font-head", display: "swap" });

export const metadata = {
  title: {
    default: "Diamond's dev — Creative Web Developer",
    template: "%s | Diamond's dev",
  },
  description:
    "Portfolio of Diamond, a creative web developer building clean, modern and responsive websites.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${body.variable} ${head.variable}`}>
        <ScrollProgress />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
