import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";

const sans = Manrope({ variable: "--font-sans", subsets: ["latin", "latin-ext"] });
const display = Playfair_Display({ variable: "--font-display", subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = { metadataBase: new URL("https://domena-do-uzupelnienia.pl"), title: { default: "Gra online z trasą do odczytania", template: "%s | Gra online" }, description: "Kameralna gra online o śladach, mapach i uważnym układaniu miejskiej opowieści.", alternates: { canonical: "/" }, robots: { index: true, follow: true } };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="pl"><body className={`${sans.variable} ${display.variable}`}>{children}</body></html>; }
