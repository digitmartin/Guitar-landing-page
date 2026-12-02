import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Maly Guitar Shop | Acoustic Guitar", description: "Order your acoustic guitar with Cash on Delivery." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
