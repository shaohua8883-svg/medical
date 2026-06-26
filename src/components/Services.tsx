 import { Stethoscope, Eye, Heart, Activity, Leaf, MoreHorizontal } from "lucide-react";
 
 const services = [
   {
     icon: Stethoscope,
     title: "Treatment in China",
     description:
       "Access world-class treatment across oncology, cardiology, neurology, orthopedics, and more at China's top JCI-accredited hospitals.",
   },
   {
     icon: Eye,
     title: "Specialist Second Opinion",
     description:
       "Get a second opinion from leading Chinese specialists. We arrange virtual or in-person consultations with expert doctors.",
   },
   {
     icon: Activity,
     title: "Dental & Cosmetic",
     description:
       "High-quality dental care and cosmetic procedures at competitive prices. From implants to aesthetic surgery.",
   },
   {
     icon: Heart,
     title: "Routine Checkup",
     description:
       "Comprehensive health checkup packages tailored for international patients. Results in English with doctor consultation.",
   },
   {
     icon: Leaf,
     title: "TCM & Wellness",
     description:
       "Traditional Chinese Medicine including acupuncture, herbal medicine, tuina massage, and wellness programs.",
   },
   {
     icon: MoreHorizontal,
     title: "Other Requests",
     description:
       "Rehabilitation, fertility treatment, health screening, or any other medical need — just ask and we'll arrange it.",
   },
 ];
 
 export default function Services() {
   return (
     <section id="services" className="section-padding bg-white">
       <div className="container-max">
         <div className="text-center">
           <h2 className="section-title">Our Services</h2>
           <p className="section-subtitle mx-auto">
             Comprehensive medical concierge services tailored for international patients seeking
             care in China.
           </p>
         </div>
 
         <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
           {services.map((service) => {
             const Icon = service.icon;
             return (
               <div
                 key={service.title}
                 className="group rounded-xl border border-dark-200 bg-white p-6 transition-all hover:border-primary-200 hover:shadow-lg hover:shadow-primary-500/5"
               >
                 <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-50 text-primary-500 transition-colors group-hover:bg-primary-500 group-hover:text-white">
                   <Icon className="h-6 w-6" />
                 </div>
                 <h3 className="mt-4 text-lg font-semibold text-dark-900">{service.title}</h3>
                 <p className="mt-2 text-sm leading-relaxed text-dark-500">{service.description}</p>
               </div>
             );
           })}
         </div>
       </div>
     </section>
   );
 }
