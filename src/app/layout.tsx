 import type { Metadata } from "next";
 import "./globals.css";
 
 export const metadata: Metadata = {
   title: "SinoCare China — Medical Concierge for Foreigners in China",
   description:
     "Your trusted medical concierge for healthcare in China. From routine checkups to specialist treatment, we help international patients access world-class hospitals with ease.",
 };
 
 export default function RootLayout({ children }: { children: React.ReactNode }) {
   return (
     <html lang="en">
       <body>{children}</body>
     </html>
   );
 }
