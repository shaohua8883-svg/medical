 import { Building, Building2, Hospital, Microscope } from "lucide-react";
 
 const hospitals = [
   {
     name: "Peking Union Medical College Hospital",
     city: "Beijing",
     specialty: "Multi-specialty · Top-ranked",
   },
   {
     name: "Shanghai Ruijin Hospital",
     city: "Shanghai",
     specialty: "Cardiology · Oncology",
   },
   {
     name: "Huashan Hospital, Fudan University",
     city: "Shanghai",
     specialty: "Neurology · Dermatology",
   },
   {
     name: "Guangdong Provincial People's Hospital",
     city: "Guangzhou",
     specialty: "Cardiology · Respiratory",
   },
   {
     name: "West China Hospital, Sichuan University",
     city: "Chengdu",
     specialty: "Multi-specialty · Surgery",
   },
   {
     name: "Beijing Anzhen Hospital",
     city: "Beijing",
     specialty: "Cardiac Surgery · Cardiology",
   },
   {
     name: "Shanghai East International Medical Center",
     city: "Shanghai",
     specialty: "International · Checkup",
   },
   {
     name: "Cleveland Clinic China (Luohu)",
     city: "Shenzhen",
     specialty: "Multi-specialty · International",
   },
 ];
 
 const cityIcons = [Building2, Building, Hospital, Microscope, Building2, Building, Hospital, Microscope] as const;
 
 export default function Hospitals() {
   return (
     <section id="hospitals" className="section-padding bg-white">
       <div className="container-max">
         <div className="text-center">
           <h2 className="section-title">Partner Hospitals</h2>
           <p className="section-subtitle mx-auto">
             We work with JCI-accredited and nationally-ranked hospitals across China&apos;s
             major cities, ensuring you receive the highest standard of care.
           </p>
         </div>
 
         <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
           {hospitals.map((hospital, idx) => {
             const Icon = cityIcons[idx];
             return (
               <div
                 key={hospital.name}
                 className="group rounded-xl border border-dark-200 bg-white p-5 transition-all hover:border-primary-200 hover:shadow-md"
               >
                 <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary-500">
                   <Icon className="h-5 w-5" />
                 </div>
                 <h3 className="mt-3 font-semibold text-dark-900 group-hover:text-primary-600 transition-colors">
                   {hospital.name}
                 </h3>
                 <p className="mt-1 text-sm text-primary-500 font-medium">{hospital.city}</p>
                 <p className="mt-1 text-xs text-dark-400">{hospital.specialty}</p>
               </div>
             );
           })}
         </div>
       </div>
     </section>
   );
 }
