import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Shipyard — Useful things for a life in motion", description: "A small catalog of thoughtfully made everyday goods." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
