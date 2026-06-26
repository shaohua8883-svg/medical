 export default function Footer() {
   return (
     <footer className="bg-dark-900 text-dark-300">
       <div className="container-max px-4 py-12 sm:px-6 lg:px-8">
         <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
           {/* Brand */}
           <div className="sm:col-span-2 lg:col-span-1">
             <div className="flex items-center gap-2">
               <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-500 text-white text-sm font-bold">
                 SC
               </div>
               <span className="font-display text-xl font-bold text-white">
                 SinoCare <span className="text-primary-400">China</span>
               </span>
             </div>
             <p className="mt-3 text-sm leading-relaxed text-dark-400">
               Your trusted medical concierge for healthcare in China. We help international
               patients navigate China&apos;s top hospitals with ease.
             </p>
           </div>
 
           {/* Quick Links */}
           <div>
             <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Quick Links</h3>
             <ul className="mt-4 space-y-2">
               {["Our Services", "Cost & Time", "Partner Hospitals", "How It Works", "Contact Us"].map((link) => (
                 <li key={link}>
                   <a
                     href={`#${link.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-")}`}
                     className="text-sm text-dark-400 transition-colors hover:text-white"
                   >
                     {link}
                   </a>
                 </li>
               ))}
             </ul>
           </div>
 
           {/* Contact */}
           <div>
             <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Contact</h3>
             <ul className="mt-4 space-y-2">
               <li>
                 <span className="text-sm text-dark-400">Warren</span>
               </li>
               <li>
                 <a href="mailto:shaohua8883@gmail.com" className="text-sm text-dark-400 transition-colors hover:text-white">
                   shaohua8883@gmail.com
                 </a>
               </li>
               <li>
                 <span className="text-sm text-dark-400">24/7 English Support</span>
               </li>
             </ul>
           </div>
 
           {/* Legal */}
           <div>
             <h3 className="text-sm font-semibold text-white uppercase tracking-wider">About</h3>
             <ul className="mt-4 space-y-2">
               <li>
                 <span className="text-sm text-dark-400">
                   SinoCare China connects international patients with China&apos;s premier
                   healthcare providers. We provide end-to-end medical concierge services.
                 </span>
               </li>
             </ul>
           </div>
         </div>
 
         <div className="mt-12 border-t border-dark-800 pt-6 text-center text-xs text-dark-500">
           &copy; {new Date().getFullYear()} SinoCare China. All rights reserved.
         </div>
       </div>
     </footer>
   );
 }
