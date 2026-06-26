 export default function Hero() {
   return (
     <section className="relative min-h-screen flex items-center bg-hero-gradient overflow-hidden">
       {/* Background decorative elements */}
       <div className="absolute inset-0 opacity-10">
         <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-blue-400 blur-3xl" />
         <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-emerald-400 blur-3xl" />
       </div>
 
       <div className="container-max relative z-10 px-4 sm:px-6 lg:px-8 py-32 md:py-40">
         <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
           {/* Left: Text */}
           <div className="max-w-2xl">
             <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm text-white/80 backdrop-blur-sm mb-6">
               <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
               24/7 English Support
             </div>
             <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
               Medical Concierge{" "}
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-emerald-300">
                 in China
               </span>
             </h1>
             <p className="mt-6 text-lg leading-relaxed text-white/80 sm:text-xl">
               Everything you need for medical care in China — in one place.
             </p>
             <p className="mt-3 text-base text-white/60">
               SinoCare is a medical concierge for foreigners coming to China for care. Whether
               it&apos;s a routine checkup, a dental implant, a specialist second opinion, or a
               complex treatment — we help you find the right hospital, doctor, and plan.
             </p>
             <div className="mt-8 flex flex-wrap gap-4">
               <a href="#services" className="btn-primary text-base px-8 py-3.5">
                 Our Services
               </a>
               <a href="#contact" className="btn-outline text-base px-8 py-3.5">
                 Contact Us Today
               </a>
             </div>
 
             {/* Stats */}
             <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
               {[
                 { value: "200+", label: "Partner Hospitals" },
                 { value: "15+", label: "Cities Across China" },
                 { value: "4.9", label: "Patient Rating" },
               ].map((stat) => (
                 <div key={stat.label}>
                   <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                     {stat.value}
                   </div>
                   <div className="mt-1 text-xs text-white/50 sm:text-sm">{stat.label}</div>
                 </div>
               ))}
             </div>
           </div>
 
           {/* Right: Images collage */}
           <div className="relative hidden lg:block">
             <div className="relative mx-auto aspect-[4/3] w-full max-w-lg">
               {/* Main image placeholder with gradient */}
               <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-400/20 to-emerald-400/20 border border-white/10 overflow-hidden">
                 <div className="absolute inset-0 flex items-center justify-center">
                   <div className="text-center text-white/60">
                     <svg className="mx-auto h-20 w-20 mb-4 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342" />
                     </svg>
                     <p className="text-sm">Top-tier medical care across China</p>
                   </div>
                 </div>
               </div>
               {/* Floating card */}
               <div className="absolute -bottom-4 -left-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 p-4 max-w-[200px]">
                 <div className="flex items-center gap-2">
                   <div className="h-8 w-8 rounded-full bg-emerald-500/30 flex items-center justify-center">
                     <svg className="h-4 w-4 text-emerald-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                     </svg>
                   </div>
                   <div className="text-white text-sm font-medium">Verified Hospitals</div>
                 </div>
               </div>
             </div>
           </div>
         </div>
       </div>
     </section>
   );
 }
