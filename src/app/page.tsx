 import Header from "@/components/Header";
 import Hero from "@/components/Hero";
 import Services from "@/components/Services";
 import CostTime from "@/components/CostTime";
 import Hospitals from "@/components/Hospitals";
 import HowItWorks from "@/components/HowItWorks";
 import Contact from "@/components/Contact";
 import Footer from "@/components/Footer";
 import ChatBot from "@/components/ChatBot";
 
 export default function HomePage() {
   return (
     <>
       <Header />
       <main>
         <Hero />
         <Services />
         <CostTime />
         <Hospitals />
         <HowItWorks />
         <Contact />
       </main>
       <Footer />
       <ChatBot />
     </>
   );
 }
