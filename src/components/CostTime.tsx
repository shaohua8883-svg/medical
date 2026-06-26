 const comparisons = [
   {
     procedure: "Heart Bypass Surgery",
     usCost: "$150,000+",
     chinaCost: "$25,000–$35,000",
     waitTime: "3–6 months",
     chinaWaitTime: "1–2 weeks",
   },
   {
     procedure: "Knee Replacement",
     usCost: "$50,000+",
     chinaCost: "$12,000–$18,000",
     waitTime: "2–6 months",
     chinaWaitTime: "1–2 weeks",
   },
   {
     procedure: "Dental Implant (per tooth)",
     usCost: "$4,000–$6,000",
     chinaCost: "$800–$1,500",
     waitTime: "2–4 weeks for consult",
     chinaWaitTime: "3–5 days",
   },
   {
     procedure: "Comprehensive Checkup",
     usCost: "$5,000–$10,000",
     chinaCost: "$500–$1,200",
     waitTime: "1–3 months",
     chinaWaitTime: "1–3 days",
   },
   {
     procedure: "MRI (Full Body)",
     usCost: "$2,500–$5,000",
     chinaCost: "$400–$800",
     waitTime: "2–6 weeks",
     chinaWaitTime: "1–3 days",
   },
   {
     procedure: "Cancer Treatment (Initial)",
     usCost: "$100,000+",
     chinaCost: "$20,000–$40,000",
     waitTime: "4–8 weeks for consult",
     chinaWaitTime: "1 week",
   },
 ];
 
 export default function CostTime() {
   return (
     <section id="cost-time" className="section-padding bg-dark-50">
       <div className="container-max">
         <div className="text-center">
           <h2 className="section-title">Cost & Time Comparison</h2>
           <p className="section-subtitle mx-auto">
             See how China compares to Western countries on medical costs and waiting times.
             Significant savings without compromising on quality.
           </p>
         </div>
 
         <div className="mt-12 overflow-x-auto rounded-xl border border-dark-200 bg-white shadow-sm">
           <table className="w-full min-w-[640px] text-left text-sm">
             <thead>
               <tr className="border-b border-dark-200 bg-dark-50">
                 <th className="px-5 py-4 font-semibold text-dark-900">Procedure</th>
                 <th className="px-5 py-4 font-semibold text-dark-500">US / Europe Cost</th>
                 <th className="px-5 py-4 font-semibold text-primary-600">China Cost</th>
                 <th className="px-5 py-4 font-semibold text-dark-500">US / Europe Wait</th>
                 <th className="px-5 py-4 font-semibold text-primary-600">China Wait</th>
               </tr>
             </thead>
             <tbody>
               {comparisons.map((row, idx) => (
                 <tr
                   key={row.procedure}
                   className={`border-b border-dark-100 transition-colors hover:bg-primary-50/50 ${
                     idx === comparisons.length - 1 ? "border-b-0" : ""
                   }`}
                 >
                   <td className="px-5 py-4 font-medium text-dark-900">{row.procedure}</td>
                   <td className="px-5 py-4 text-dark-500">{row.usCost}</td>
                   <td className="px-5 py-4 font-medium text-primary-600">{row.chinaCost}</td>
                   <td className="px-5 py-4 text-dark-500">{row.waitTime}</td>
                   <td className="px-5 py-4 font-medium text-primary-600">{row.chinaWaitTime}</td>
                 </tr>
               ))}
             </tbody>
           </table>
         </div>
 
         <p className="mt-6 text-center text-sm text-dark-400">
           * Costs are estimates and may vary based on individual cases, hospital choice, and
           treatment complexity. Contact us for a personalized quote.
         </p>
       </div>
     </section>
   );
 }
