 const steps = [
   {
     step: "01",
     title: "Tell Us Your Needs",
     description:
       "Contact us via phone, email, or our chat widget. Tell us about your medical condition, preferred location, and timeline.",
   },
   {
     step: "02",
     title: "Get Matched & Quoted",
     description:
       "We match you with the best hospital and doctor for your case. You'll receive a detailed plan including cost estimates and timeline within 12 hours.",
   },
   {
     step: "03",
     title: "Travel & Arrival Support",
     description:
       "We assist with medical visa invitations, airport pickup, hotel booking, and hospital registration. A dedicated coordinator meets you at the hospital.",
   },
   {
     step: "04",
     title: "Treatment & Follow-up",
     description:
       "Our team stays with you throughout your treatment, providing translation, billing support, and follow-up care coordination after you return home.",
   },
 ];
 
 export default function HowItWorks() {
   return (
     <section id="how-it-works" className="section-padding bg-dark-50">
       <div className="container-max">
         <div className="text-center">
           <h2 className="section-title">How It Works</h2>
           <p className="section-subtitle mx-auto">
             From your first inquiry to post-treatment follow-up — we handle everything so you
             can focus on your health.
           </p>
         </div>
 
         <div className="relative mt-16">
           {/* Connection line (desktop) */}
           <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-primary-500 via-primary-300 to-primary-100 lg:block" />
 
           <div className="space-y-12 lg:space-y-0">
             {steps.map((item, idx) => (
               <div
                 key={item.step}
                 className={`relative flex flex-col lg:flex-row ${
                   idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                 } items-center gap-8 lg:gap-16`}
               >
                 {/* Content card */}
                 <div className="flex-1">
                   <div
                     className={`rounded-xl border border-dark-200 bg-white p-6 shadow-sm transition-all hover:shadow-md ${
                       idx % 2 === 0 ? "lg:text-right" : ""
                     }`}
                   >
                     <span className="inline-block rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-600">
                       Step {item.step}
                     </span>
                     <h3 className="mt-3 text-xl font-semibold text-dark-900">{item.title}</h3>
                     <p className="mt-2 text-sm leading-relaxed text-dark-500">
                       {item.description}
                     </p>
                   </div>
                 </div>
 
                 {/* Center dot */}
                 <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 border-white bg-primary-500 text-sm font-bold text-white shadow-lg lg:absolute lg:left-1/2 lg:-translate-x-1/2">
                   {item.step}
                 </div>
 
                 {/* Spacer on the other side */}
                 <div className="flex-1 hidden lg:block" />
               </div>
             ))}
           </div>
         </div>
       </div>
     </section>
   );
 }
