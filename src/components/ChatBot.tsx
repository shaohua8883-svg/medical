 "use client";
 import { useState, useRef, useEffect, useCallback } from "react";
 import { MessageCircle, X, Send, ChevronDown } from "lucide-react";
 
 // ── Types ──
 type StepId =
   | "greeting"
   | "condition_treatment"
   | "condition_treatment_custom"
   | "urgency_treatment"
   | "other_detail"
   | "name"
   | "phone"
   | "email"
   | "currently_treating"
   | "can_provide_records"
   | "additional_info"
   | "complete";
 
 type ButtonOption = { label: string; value: string; next: StepId; span?: boolean };
 type InputConfig = {
   type: "text" | "tel";
   key: string;
   placeholder: string;
   validate?: "name" | "phone" | "shortText";
   errorMsg?: string;
 };
 type Step =
   | { type: "bot"; messages: string[]; key?: string; buttons?: ButtonOption[]; input?: undefined; next?: StepId }
   | { type: "bot"; messages: string[]; key?: string; input: InputConfig; buttons?: undefined; next?: StepId }
   | { type: "complete" };
 
 interface Message {
   role: "bot" | "user";
   text: string;
 }
 
 // ── Flow definition ──
 const steps: Record<StepId, Step> = {
   greeting: {
     type: "bot",
     messages: [
       "👋 <strong>SinoCare China</strong>'s assistant here.",
       "Tell me what you need — your care manager will message you on WhatsApp or email within <strong>12 hours</strong> with hospitals, timeline, and a cost estimate.",
     ],
     key: "service",
     next: "condition_treatment",
     buttons: [
       { label: "Treatment in China", value: "treatment", next: "condition_treatment" },
       { label: "Specialist Second Opinion", value: "specialist_second_opinion", next: "condition_treatment" },
       { label: "Dental & Cosmetic", value: "dental_cosmetic", next: "other_detail" },
       { label: "Routine Checkup", value: "routine_checkup", next: "other_detail" },
       { label: "TCM & Wellness", value: "tcm_wellness", next: "other_detail" },
       { label: "Other requests", value: "other", next: "other_detail" },
     ],
   },
   condition_treatment: {
     type: "bot",
     messages: [
       "Got it. Please choose the specialist area that best fits your situation — this helps us match you with the right doctor.",
     ],
     key: "condition",
     next: "urgency_treatment",
     buttons: [
       { label: "Cancer", value: "Cancer Specialist", next: "urgency_treatment" },
       { label: "Cardiac", value: "Cardiac Specialist", next: "urgency_treatment" },
       { label: "Neuro", value: "Neuro Specialist", next: "urgency_treatment" },
       { label: "Orthopedic", value: "Orthopedic Specialist", next: "urgency_treatment" },
       { label: "Pulmonary", value: "Pulmonary Specialist", next: "urgency_treatment" },
       { label: "Digestive", value: "Digestive Specialist", next: "urgency_treatment" },
       { label: "Urology", value: "Urology Specialist", next: "urgency_treatment" },
       { label: "Internal", value: "Internal Specialist", next: "urgency_treatment" },
       { label: "Other", value: null as unknown as string, next: "condition_treatment_custom", span: true },
     ],
   },
   condition_treatment_custom: {
     type: "bot",
     messages: ["Got it — in a few words, what condition or treatment?"],
     key: "condition",
     next: "urgency_treatment",
     input: { type: "text", key: "condition", placeholder: "e.g. Liver transplant evaluation", validate: "shortText", errorMsg: "Please share a few words." },
   },
   urgency_treatment: {
     type: "bot",
     messages: ["How soon are you hoping to start treatment?"],
     key: "urgency",
     next: "name",
     buttons: [
       { label: "Within 2 weeks", value: "Urgent", next: "name" },
       { label: "1–3 months from now", value: "Planning", next: "name" },
       { label: "Just researching for now", value: "Researching", next: "name" },
     ],
   },
   other_detail: {
     type: "bot",
     messages: ["Got it. In a few words, please describe what you need help with."],
     key: "other_detail",
     next: "name",
     input: { type: "text", key: "other_detail", placeholder: "Describe what you need...", validate: "shortText", errorMsg: "Please share a few words." },
   },
   name: {
     type: "bot",
     messages: ["Thanks for sharing. What's your first name — so we know how to greet you?"],
     key: "name",
     next: "phone",
     input: { type: "text", key: "name", placeholder: "Your first name", validate: "name", errorMsg: "Please share your first name." },
   },
   phone: {
     type: "bot",
     messages: ["Nice to meet you, <strong>{name}</strong>.", "Your WhatsApp number with country code (e.g. +86..., +971...)?"],
     key: "phone",
     next: "email",
     input: { type: "tel", key: "phone", placeholder: "+86 138 0000 0000", validate: "phone", errorMsg: "That doesn't look right — please check the number." },
   },
   email: {
     type: "bot",
     messages: ["And your email — so we can send the written plan and cost estimate to your inbox too."],
     key: "email",
     next: "currently_treating",
     input: { type: "text", key: "detail", placeholder: "Any other details about your case?", validate: "shortText", errorMsg: "Please share a few words." },
   },
   currently_treating: {
     type: "bot",
     messages: ["Are you currently receiving any treatment for this condition?"],
     key: "currently_treating",
     next: "can_provide_records",
     buttons: [
       { label: "Yes, I am", value: "yes", next: "can_provide_records" },
       { label: "No, not yet", value: "no", next: "can_provide_records" },
     ],
   },
   can_provide_records: {
     type: "bot",
     messages: ["Would you be able to share medical records or test reports if our care team needs them?"],
     key: "can_provide_records",
     next: "additional_info",
     buttons: [
       { label: "Yes, I can provide them", value: "yes", next: "additional_info" },
       { label: "Not sure yet", value: "unsure", next: "additional_info" },
     ],
   },
   additional_info: {
     type: "bot",
     messages: ["Anything else you'd like us to know before we reach out?"],
     key: "additional_info",
     next: "complete",
     input: { type: "text", key: "additional_info", placeholder: "Anything else?", validate: "shortText", errorMsg: "Please share a few words." },
   },
   complete: { type: "complete" },
 };
 
 // ── Component ──
 export default function ChatBot() {
   const [open, setOpen] = useState(false);
   const [currentStep, setCurrentStep] = useState<StepId>("greeting");
   const [messages, setMessages] = useState<Message[]>([]);
   const [answers, setAnswers] = useState<Record<string, string>>({});
   const [showButtons, setShowButtons] = useState(true);
   const [showInput, setShowInput] = useState(false);
   const [inputValue, setInputValue] = useState("");
   const [inputError, setInputError] = useState("");
   const [isTyping, setIsTyping] = useState(false);
   const [submitted, setSubmitted] = useState(false);
   const [showScrollBtn, setShowScrollBtn] = useState(false);
   const chatRef = useRef<HTMLDivElement>(null);
   const inputRef = useRef<HTMLInputElement>(null);
 
   // Show chat bubble after 5s
   useEffect(() => {
     const timer = setTimeout(() => {
       setOpen(true);
     }, 5000);
     return () => clearTimeout(timer);
   }, []);
 
   // Handle step transitions
   const goToStep = useCallback(
     (stepId: StepId) => {
       setCurrentStep(stepId);
       setShowButtons(false);
       setShowInput(false);
       setInputValue("");
       setInputError("");
       setIsTyping(true);
 
       const step = steps[stepId];
       if (step.type === "complete") {
         // Simulate typing then show completion
         setTimeout(() => {
           setIsTyping(false);
           setSubmitted(true);
           setMessages((prev) => [
             ...prev,
             { role: "bot", text: "✅ <strong>Thank you!</strong> We've received your information. Warren will reach out to you within 12 hours with hospitals, timeline, and cost estimates." },
           ]);
         }, 1200);
         return;
       }
 
       // Type out messages
       let delay = 0;
       const msgs = step.messages;
       for (let i = 0; i < msgs.length; i++) {
         delay += 600 + Math.random() * 400;
         const msgText = msgs[i].replace("{name}", answers["name"] || "");
         setTimeout(() => {
           setMessages((prev) => [...prev, { role: "bot", text: msgText }]);
           if (i === msgs.length - 1) {
             setIsTyping(false);
             if (step.buttons) {
               setShowButtons(true);
             } else if (step.input) {
               setShowInput(true);
               setTimeout(() => inputRef.current?.focus(), 100);
             }
           }
         }, delay);
       }
     },
     [answers]
   );
 
   // Init
   useEffect(() => {
     if (messages.length === 0) {
       goToStep("greeting");
     }
   }, [messages.length, goToStep]);
 
   // Auto-scroll
   useEffect(() => {
     if (chatRef.current) {
       chatRef.current.scrollTop = chatRef.current.scrollHeight;
     }
   }, [messages, showButtons, showInput]);
 
   // Track scroll position for "scroll to bottom" button
   const handleScroll = useCallback(() => {
     if (chatRef.current) {
       const { scrollTop, scrollHeight, clientHeight } = chatRef.current;
       setShowScrollBtn(scrollHeight - scrollTop - clientHeight > 100);
     }
   }, []);
 
   const scrollToBottom = () => {
     if (chatRef.current) {
       chatRef.current.scrollTo({ top: chatRef.current.scrollHeight, behavior: "smooth" });
     }
   };
 
   // Handle button click
   const handleButtonClick = (value: string, next: StepId) => {
     setMessages((prev) => [...prev, { role: "user", text: value }]);
     setShowButtons(false);
     if (value) {
       const step = steps[currentStep];
       if (step.type === "bot" && step.key) {
         setAnswers((prev) => ({ ...prev, [step.key!]: value }));
       }
     }
     goToStep(next);
   };
 
   // Handle input submit
   const handleInputSubmit = (e: React.FormEvent) => {
     e.preventDefault();
     const step = steps[currentStep];
     if (step.type === "bot" && step.input) {
       const val = inputValue.trim();
       // Validation
       if (step.input.validate === "name" && val.length < 1) {
         setInputError(step.input.errorMsg || "Required");
         return;
       }
       if (step.input.validate === "shortText" && val.length < 1) {
         setInputError(step.input.errorMsg || "Required");
         return;
       }
       if (step.input.validate === "phone" && val.replace(/[\s\-\(\)]/g, "").length < 5) {
         setInputError(step.input.errorMsg || "Please enter a valid phone number");
         return;
       }
       setInputError("");
       setMessages((prev) => [...prev, { role: "user", text: val }]);
       setShowInput(false);
       setAnswers((prev) => ({ ...prev, [step.key!]: val }));
       setInputValue("");
 
       // Collect data and get reply from API
       const newAnswers = { ...answers, [step.key!]: val };
 
       // If we're at the email step, also send data to the server
       if (step.key === "detail" && currentStep === "email") {
         // Send to API endpoint
         fetch("/api/chat/lead", {
           method: "POST",
           headers: { "Content-Type": "application/json" },
           body: JSON.stringify(newAnswers),
         }).catch(() => {
           // Silently fail — the chatbot flow continues regardless
         });
       }
 
       if (step.next) {
         goToStep(step.next);
       }
     }
   };
 
   return (
     <>
       {/* Floating button */}
       <button
         onClick={() => setOpen(!open)}
         className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary-500 text-white shadow-lg transition-all hover:bg-primary-600 hover:scale-105 active:scale-95"
         aria-label="Open chat"
       >
         {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
       </button>
 
       {/* Chat panel */}
       {open && (
         <div className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] rounded-2xl border border-dark-200 bg-white shadow-2xl animate-slide-up flex flex-col overflow-hidden">
           {/* Header */}
           <div className="flex items-center gap-3 bg-primary-500 px-4 py-3.5 text-white">
             <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-sm font-bold">
               SC
             </div>
             <div className="flex-1 min-w-0">
               <div className="text-sm font-semibold">Warren</div>
               <div className="text-xs text-white/70">Chat Agent · Typically replies in 12h</div>
             </div>
             <button onClick={() => setOpen(false)} className="rounded-full p-1 hover:bg-white/10">
               <X className="h-4 w-4" />
             </button>
           </div>
 
           {/* Messages */}
           <div
             ref={chatRef}
             className="flex-1 overflow-y-auto px-4 py-4 space-y-3"
             style={{ maxHeight: "420px" }}
             onScroll={handleScroll}
           >
             {messages.map((msg, idx) => (
               <div
                 key={idx}
                 className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
               >
                 <div
                   className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed animate-fade-in-up ${
                     msg.role === "user"
                       ? "bg-primary-500 text-white rounded-br-md"
                       : "bg-dark-100 text-dark-800 rounded-bl-md"
                   }`}
                   dangerouslySetInnerHTML={{ __html: msg.text }}
                 />
               </div>
             ))}
 
             {/* Typing indicator */}
             {isTyping && (
               <div className="flex justify-start">
                 <div className="bg-dark-100 rounded-2xl rounded-bl-md px-4 py-3 flex gap-1">
                   <span className="typing-dot h-2 w-2 rounded-full bg-dark-400" />
                   <span className="typing-dot h-2 w-2 rounded-full bg-dark-400" />
                   <span className="typing-dot h-2 w-2 rounded-full bg-dark-400" />
                 </div>
               </div>
             )}
 
             {/* Buttons */}
             {showButtons && !isTyping && (() => {
               const step = steps[currentStep];
               if (step.type === "bot" && step.buttons) {
                 return (
                   <div className="flex flex-wrap gap-2 pt-1 animate-fade-in-up">
                     {step.buttons.map((btn) => (
                       <button
                         key={btn.label}
                         onClick={() => handleButtonClick(btn.value, btn.next)}
                         className={`rounded-full border border-primary-200 bg-white px-4 py-2 text-sm font-medium text-primary-600 transition-all hover:bg-primary-50 hover:border-primary-300 active:scale-95 ${
                           btn.span ? "w-full" : ""
                         }`}
                       >
                         {btn.label}
                       </button>
                     ))}
                   </div>
                 );
               }
               return null;
             })()}
 
             {/* Input */}
             {showInput && !isTyping && (() => {
               const step = steps[currentStep];
               if (step.type === "bot" && step.input) {
                 return (
                   <form onSubmit={handleInputSubmit} className="flex gap-2 pt-1 animate-fade-in-up">
                     <input
                       ref={inputRef}
                       type={step.input.type}
                       value={inputValue}
                       onChange={(e) => { setInputValue(e.target.value); setInputError(""); }}
                       placeholder={step.input.placeholder}
                       className={`flex-1 rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-all ${
                         inputError ? "border-red-300 ring-1 ring-red-200" : "border-dark-300 focus:border-primary-500"
                       }`}
                     />
                     <button
                       type="submit"
                       className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500 text-white transition-all hover:bg-primary-600 active:scale-95"
                     >
                       <Send className="h-4 w-4" />
                     </button>
                   </form>
                 );
               }
               return null;
             })()}
 
             {/* Error message */}
             {inputError && (
               <div className="text-xs text-red-500 animate-fade-in">{inputError}</div>
             )}
 
             {/* Submitted state */}
             {submitted && (
               <div className="flex flex-col items-center py-4 text-center animate-fade-in">
                 <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-100 text-accent-500">
                   <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                   </svg>
                 </div>
                 <p className="mt-2 text-xs text-dark-400">Warren will contact you soon</p>
               </div>
             )}
           </div>
 
           {/* Scroll to bottom */}
           {showScrollBtn && (
             <button
               onClick={scrollToBottom}
               className="absolute bottom-14 left-1/2 -translate-x-1/2 flex h-7 w-7 items-center justify-center rounded-full bg-dark-200 text-dark-500 shadow-md hover:bg-dark-300 transition-all animate-fade-in"
             >
               <ChevronDown className="h-4 w-4" />
             </button>
           )}
 
           {/* Footer */}
           <div className="border-t border-dark-100 px-4 py-2 text-center text-[10px] text-dark-400">
             Powered by SinoCare China · 24/7 English Support
           </div>
         </div>
       )}
     </>
   );
 }
