import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/sections/WhatsAppButton";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata = {
  title: "Samra Constructions | Interior Design, Renovation & Architecture",
  description:
    "Samra Constructions delivers premium interior design, renovation and architecture services for homes and businesses.",
};

export default function RootLayout({ children }) {
  return (
    // overflow-x-clip on both html and body stops anything that sticks out sideways from
    // widening the page on phones (which pushes the fixed navbar's hamburger off-screen).
    // "clip" is used instead of "hidden" so sticky elements keep working.
    <html lang="en" className={`${inter.variable} ${playfair.variable} overflow-x-clip`}>
      <body className="overflow-x-clip font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}