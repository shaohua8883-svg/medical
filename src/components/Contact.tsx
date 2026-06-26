 "use client";
 import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
 import { useState } from "react";
 
 export default function Contact() {
   const [submitted, setSubmitted] = useState(false);
 
   const handleSubmit = (e: React.FormEvent) => {
     e.preventDefault();
     // In a real app, send to an API endpoint
     setSubmitted(true);
   };
 
   return (
     <section id="contact" className="section-padding bg-white">
       <div className="container-max">
         <div className="text-center">
           <h2 className="section-title">Contact Us Today</h2>
           <p className="section-subtitle mx-auto">
             Ready to start your medical journey in China? We&apos;re here to help.
           </p>
         </div>
 
         <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
           {/* Contact info */}
           <div>
             <div className="space-y-6">
               <div className="flex items-start gap-4">
                 <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-500">
                   <Mail className="h-5 w-5" />
                 </div>
                 <div>
                   <h3 className="font-semibold text-dark-900">Email</h3>
                   <a
                     href="mailto:shaohua8883@gmail.com"
                     className="mt-1 block text-dark-500 transition-colors hover:text-primary-500"
                   >
                     shaohua8883@gmail.com
                   </a>
                 </div>
               </div>
 
               <div className="flex items-start gap-4">
                 <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-500">
                   <Phone className="h-5 w-5" />
                 </div>
                 <div>
                   <h3 className="font-semibold text-dark-900">Phone / WhatsApp</h3>
                   <p className="mt-1 text-dark-500">Contact us for our direct line</p>
                 </div>
               </div>
 
               <div className="flex items-start gap-4">
                 <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-500">
                   <MapPin className="h-5 w-5" />
                 </div>
                 <div>
                   <h3 className="font-semibold text-dark-900">Contact Person</h3>
                   <p className="mt-1 text-dark-500">Warren — Your Medical Concierge</p>
                 </div>
               </div>
 
               <div className="flex items-start gap-4">
                 <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-500">
                   <Clock className="h-5 w-5" />
                 </div>
                 <div>
                   <h3 className="font-semibold text-dark-900">Response Time</h3>
                   <p className="mt-1 text-dark-500">
                     We respond within <strong>12 hours</strong> on WhatsApp and email
                   </p>
                 </div>
               </div>
             </div>
           </div>
 
           {/* Contact form */}
           <div className="rounded-xl border border-dark-200 bg-white p-6 shadow-sm">
             {submitted ? (
               <div className="flex flex-col items-center justify-center py-12 text-center">
                 <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent-100 text-accent-500">
                   <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                   </svg>
                 </div>
                 <h3 className="mt-4 text-lg font-semibold text-dark-900">Thank You!</h3>
                 <p className="mt-2 text-sm text-dark-500">
                   We&apos;ll get back to you within 12 hours.
                 </p>
               </div>
             ) : (
               <form onSubmit={handleSubmit} className="space-y-4">
                 <div className="grid gap-4 sm:grid-cols-2">
                   <div>
                     <label htmlFor="name" className="block text-sm font-medium text-dark-700">
                       Full Name
                     </label>
                     <input
                       id="name"
                       type="text"
                       required
                       placeholder="Jane Doe"
                       className="mt-1 block w-full rounded-lg border border-dark-300 px-3 py-2.5 text-sm text-dark-900 placeholder-dark-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                     />
                   </div>
                   <div>
                     <label htmlFor="email" className="block text-sm font-medium text-dark-700">
                       Email
                     </label>
                     <input
                       id="email"
                       type="email"
                       required
                       placeholder="jane@example.com"
                       className="mt-1 block w-full rounded-lg border border-dark-300 px-3 py-2.5 text-sm text-dark-900 placeholder-dark-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                     />
                   </div>
                 </div>
                 <div>
                   <label htmlFor="phone" className="block text-sm font-medium text-dark-700">
                     Phone / WhatsApp
                   </label>
                   <input
                     id="phone"
                     type="tel"
                     placeholder="+86 138 0000 0000"
                     className="mt-1 block w-full rounded-lg border border-dark-300 px-3 py-2.5 text-sm text-dark-900 placeholder-dark-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                   />
                 </div>
                 <div>
                   <label htmlFor="message" className="block text-sm font-medium text-dark-700">
                     Tell us about your needs
                   </label>
                   <textarea
                     id="message"
                     rows={4}
                     required
                     placeholder="Describe your condition, treatment needs, or any questions..."
                     className="mt-1 block w-full rounded-lg border border-dark-300 px-3 py-2.5 text-sm text-dark-900 placeholder-dark-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                   />
                 </div>
                 <button type="submit" className="btn-primary w-full">
                   <Send className="h-4 w-4" />
                   Send Message
                 </button>
               </form>
             )}
           </div>
         </div>
       </div>
     </section>
   );
 }
