 "use client";
 import { useState } from "react";
 import { Menu, X } from "lucide-react";
 
 const navLinks = [
   { href: "#services", label: "Our Services" },
   { href: "#cost-time", label: "Cost & Time" },
   { href: "#hospitals", label: "Partner Hospitals" },
   { href: "#how-it-works", label: "How It Works" },
   { href: "#contact", label: "Contact Us" },
 ];
 
 export default function Header() {
   const [open, setOpen] = useState(false);
 
   return (
     <header className="fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
       <div className="container-max flex items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
         {/* Logo */}
         <a href="/" className="flex items-center gap-2">
           <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-500 text-white text-sm font-bold">
             SC
           </div>
           <span className="font-display text-xl font-bold text-dark-900">
             SinoCare <span className="text-primary-500">China</span>
           </span>
         </a>
 
         {/* Desktop nav */}
         <nav className="hidden md:flex items-center gap-8">
           {navLinks.map((link) => (
             <a
               key={link.href}
               href={link.href}
               className="text-sm font-medium text-dark-600 transition-colors hover:text-primary-500"
             >
               {link.label}
             </a>
           ))}
           <a
             href="#contact"
             className="btn-primary text-sm"
           >
             Contact Us Today
           </a>
         </nav>
 
         {/* Mobile toggle */}
         <button
           onClick={() => setOpen(!open)}
           className="md:hidden rounded-lg p-2 text-dark-600 hover:bg-dark-100"
           aria-label="Toggle navigation"
         >
           {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
         </button>
       </div>
 
       {/* Mobile menu */}
       {open && (
         <div className="md:hidden border-t border-dark-200 bg-white px-4 pb-4 pt-2 animate-fade-in">
           {navLinks.map((link) => (
             <a
               key={link.href}
               href={link.href}
               onClick={() => setOpen(false)}
               className="block rounded-lg px-3 py-2.5 text-sm font-medium text-dark-600 transition-colors hover:bg-dark-50 hover:text-primary-500"
             >
               {link.label}
            </a>
          ))}
           <a
             href="#contact"
             onClick={() => setOpen(false)}
             className="btn-primary mt-2 w-full"
           >
             Contact Us Today
           </a>
         </div>
       )}
     </header>
   );
 }
