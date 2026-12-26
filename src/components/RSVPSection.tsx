// "use client";

// import { useState, useRef } from "react";
// import { motion, useInView } from "framer-motion";
// import { useForm } from "react-hook-form";
// import { Phone, MessageCircle, CheckCircle, Send, Users } from "lucide-react";
// import { weddingConfig } from "@/config/weddingData";
// import { useLanguage } from "@/i18n/LanguageContext";
// import { formatLocalizedDate } from "@/i18n/translations";

// interface RSVPFormData {
//   name: string;
//   phone: string;
//   guests: string;
//   attending: "yes" | "no";
//   message?: string;
// }

// type ErrorKey =
//   | "nameRequired"
//   | "nameMinLength"
//   | "phoneRequired"
//   | "phoneMinLength"
//   | "guestsError";

// export default function RSVPSection() {
//   const { language, t } = useLanguage();
//   const ref = useRef<HTMLDivElement>(null);
//   const inView = useInView(ref, { once: true, margin: "-80px" });
//   const [submitted, setSubmitted] = useState(false);
//   const [formErrorKey, setFormErrorKey] = useState<ErrorKey | null>(null);

//   const {
//     register,
//     handleSubmit,
//     formState: { errors, isSubmitting },
//   } = useForm<RSVPFormData>({
//     defaultValues: { guests: "1", attending: "yes" },
//   });

//   const onSubmit = async (data: RSVPFormData) => {
//     setFormErrorKey(null);
//     const guestsNum = parseInt(data.guests, 10);
//     if (isNaN(guestsNum) || guestsNum < 1 || guestsNum > 10) {
//       setFormErrorKey("guestsError");
//       return;
//     }
//     await new Promise((r) => setTimeout(r, 1200));
//     console.log("RSVP Data:", { ...data, guests: guestsNum });
//     setSubmitted(true);
//   };

//   const whatsappUrl = (number: string, message: string) =>
//     `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

//   const resolveFieldError = (key?: string): string | null => {
//     if (!key) return null;
//     if (key in t.rsvp) {
//       const val = t.rsvp[key as ErrorKey];
//       return typeof val === "string" ? val : null;
//     }
//     return key;
//   };

//   const deadlineDisplay = formatLocalizedDate(weddingConfig.rsvp.deadlineIso, language);
//   const whatsappMessage = t.rsvp.whatsappPrefill(
//     weddingConfig.groom.firstName,
//     weddingConfig.bride.firstName
//   );

//   return (
//     <section
//       id="rsvp"
//       ref={ref}
//       className="py-28 px-6 overflow-hidden"
//       style={{ background: "linear-gradient(180deg, #FAF7F2 0%, #F5E6C8 50%, #FAF7F2 100%)" }}
//     >
//       <div className="max-w-6xl mx-auto">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={inView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.8 }}
//           className="text-center mb-20"
//         >
//           <p className="font-sans text-[#C9A84C] uppercase tracking-[0.35em] text-xs mb-4">
//             {t.rsvp.eyebrow}
//           </p>
//           <h2 className="font-script text-[#6B2D3E] mb-4" style={{ fontSize: "clamp(2.5rem,6vw,4rem)" }}>
//             {t.rsvp.heading}
//           </h2>
//           <div className="ornament-divider max-w-xs mx-auto">
//             <span className="font-serif text-[#C9A84C] text-xl">❧</span>
//           </div>
//           <p className="font-serif text-[#9C8E82] italic mt-6 max-w-xl mx-auto leading-relaxed">
//             {t.rsvp.subtitlePrefix} {deadlineDisplay} {t.rsvp.subtitleSuffix}
//           </p>
//         </motion.div>

//         <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
//           {/* RSVP Form */}
//           <motion.div
//             initial={{ opacity: 0, x: -50 }}
//             animate={inView ? { opacity: 1, x: 0 } : {}}
//             transition={{ duration: 0.9, delay: 0.2 }}
//             className="lg:col-span-3"
//           >
//             {submitted ? (
//               <motion.div
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 transition={{ duration: 0.6 }}
//                 className="p-12 text-center h-full flex flex-col items-center justify-center"
//                 style={{ border: "1px solid rgba(201,168,76,0.25)", background: "rgba(255,255,255,0.8)" }}
//               >
//                 <div
//                   className="w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto"
//                   style={{ background: "linear-gradient(135deg, #C9A84C, #E8C97A)" }}
//                 >
//                   <CheckCircle size={36} className="text-white" />
//                 </div>
//                 <h3 className="font-serif text-[#3C2415] text-3xl font-semibold mb-3">
//                   {t.rsvp.thankYouTitle}
//                 </h3>
//                 <p className="font-sans text-[#9C8E82] text-sm leading-relaxed mb-6">
//                   {t.rsvp.thankYouMessage}
//                 </p>
//                 <p className="font-script text-[#C9A84C] text-2xl">{t.rsvp.withLove}</p>
//                 <p className="font-couple-script text-[#6B2D3E] text-3xl mt-1">
//                   {weddingConfig.groom.firstName} &amp; {weddingConfig.bride.firstName}
//                 </p>
//               </motion.div>
//             ) : (
//               <form
//                 onSubmit={handleSubmit(onSubmit)}
//                 noValidate
//                 className="p-8 sm:p-10"
//                 style={{
//                   border: "1px solid rgba(201,168,76,0.25)",
//                   background: "rgba(255,255,255,0.8)",
//                   backdropFilter: "blur(10px)",
//                 }}
//               >
//                 <div className="space-y-6">
//                   {/* Name */}
//                   <div>
//                     <label className="font-sans text-[#9C8E82] uppercase tracking-[0.2em] text-xs block mb-2">
//                       {t.rsvp.nameLabel}
//                     </label>
//                     <input
//                       {...register("name", {
//                         required: "nameRequired",
//                         minLength: { value: 2, message: "nameMinLength" },
//                       })}
//                       placeholder={t.rsvp.namePlaceholder}
//                       className="w-full px-4 py-3 font-sans text-sm text-[#3C2415] outline-none transition-all"
//                       style={{
//                         background: "transparent",
//                         border: "1px solid rgba(201,168,76,0.3)",
//                         borderBottom: errors.name ? "2px solid #E57373" : "2px solid #C9A84C",
//                       }}
//                     />
//                     {errors.name?.message && (
//                       <p className="font-sans text-red-500 text-xs mt-1">
//                         {resolveFieldError(errors.name.message)}
//                       </p>
//                     )}
//                   </div>

//                   {/* Phone */}
//                   <div>
//                     <label className="font-sans text-[#9C8E82] uppercase tracking-[0.2em] text-xs block mb-2">
//                       {t.rsvp.phoneLabel}
//                     </label>
//                     <input
//                       {...register("phone", {
//                         required: "phoneRequired",
//                         minLength: { value: 10, message: "phoneMinLength" },
//                       })}
//                       placeholder={t.rsvp.phonePlaceholder}
//                       type="tel"
//                       className="w-full px-4 py-3 font-sans text-sm text-[#3C2415] outline-none transition-all"
//                       style={{
//                         background: "transparent",
//                         border: "1px solid rgba(201,168,76,0.3)",
//                         borderBottom: errors.phone ? "2px solid #E57373" : "2px solid #C9A84C",
//                       }}
//                     />
//                     {errors.phone?.message && (
//                       <p className="font-sans text-red-500 text-xs mt-1">
//                         {resolveFieldError(errors.phone.message)}
//                       </p>
//                     )}
//                   </div>

//                   {/* Attending + Guests row */}
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//                     <div>
//                       <label className="font-sans text-[#9C8E82] uppercase tracking-[0.2em] text-xs block mb-2">
//                         {t.rsvp.attendingLabel}
//                       </label>
//                       <select
//                         {...register("attending", { required: true })}
//                         className="w-full px-4 py-3 font-sans text-sm text-[#3C2415] outline-none appearance-none cursor-pointer"
//                         style={{
//                           background: "rgba(255,255,255,0.9)",
//                           border: "1px solid rgba(201,168,76,0.3)",
//                           borderBottom: "2px solid #C9A84C",
//                         }}
//                       >
//                         <option value="yes">{t.rsvp.attendingYes}</option>
//                         <option value="no">{t.rsvp.attendingNo}</option>
//                       </select>
//                     </div>

//                     <div>
//                       <label className="font-sans text-[#9C8E82] uppercase tracking-[0.2em] text-xs block mb-2">
//                         {t.rsvp.guestsLabel}
//                       </label>
//                       <div className="relative">
//                         <Users size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C9A84C]/60" />
//                         <input
//                           {...register("guests", { required: true })}
//                           type="number"
//                           min={1}
//                           max={10}
//                           className="w-full pl-9 pr-4 py-3 font-sans text-sm text-[#3C2415] outline-none"
//                           style={{
//                             background: "transparent",
//                             border: "1px solid rgba(201,168,76,0.3)",
//                             borderBottom: "2px solid #C9A84C",
//                           }}
//                         />
//                       </div>
//                     </div>
//                   </div>

//                   {/* Message */}
//                   <div>
//                     <label className="font-sans text-[#9C8E82] uppercase tracking-[0.2em] text-xs block mb-2">
//                       {t.rsvp.messageLabel}
//                     </label>
//                     <textarea
//                       {...register("message")}
//                       placeholder={t.rsvp.messagePlaceholder}
//                       rows={4}
//                       className="w-full px-4 py-3 font-sans text-sm text-[#3C2415] outline-none resize-none"
//                       style={{
//                         background: "transparent",
//                         border: "1px solid rgba(201,168,76,0.3)",
//                         borderBottom: "2px solid rgba(201,168,76,0.4)",
//                       }}
//                     />
//                   </div>

//                   {/* Form error */}
//                   {formErrorKey && (
//                     <p className="font-sans text-red-500 text-xs">{t.rsvp[formErrorKey]}</p>
//                   )}

//                   {/* Submit */}
//                   <button
//                     type="submit"
//                     disabled={isSubmitting}
//                     className="btn-gold w-full py-4 font-sans text-sm uppercase tracking-[0.2em] font-semibold text-[#3C2415] flex items-center justify-center gap-3 disabled:opacity-70 cursor-pointer"
//                   >
//                     {isSubmitting ? (
//                       <>
//                         <div className="w-4 h-4 border-2 border-[#3C2415]/30 border-t-[#3C2415] rounded-full animate-spin" />
//                         {t.rsvp.sending}
//                       </>
//                     ) : (
//                       <>
//                         <Send size={15} />
//                         {t.rsvp.submitButton}
//                       </>
//                     )}
//                   </button>
//                 </div>
//               </form>
//             )}
//           </motion.div>

//           {/* Contact panel */}
//           <motion.div
//             initial={{ opacity: 0, x: 50 }}
//             animate={inView ? { opacity: 1, x: 0 } : {}}
//             transition={{ duration: 0.9, delay: 0.4 }}
//             className="lg:col-span-2 space-y-6"
//           >
//             <div
//               className="p-8"
//               style={{ border: "1px solid rgba(201,168,76,0.25)", background: "rgba(255,255,255,0.7)" }}
//             >
//               <p className="font-sans text-[#C9A84C] uppercase tracking-[0.25em] text-xs mb-3">
//                 {t.rsvp.contactEyebrow}
//               </p>
//               <h3 className="font-serif text-[#3C2415] text-2xl font-light mb-6">
//                 {t.rsvp.contactHeading}
//               </h3>

//               {/* Groom's family */}
//               <div className="mb-6">
//                 <p className="font-sans text-[#9C8E82] uppercase tracking-[0.2em] text-xs mb-3">
//                   {t.rsvp.groomSideLabel}
//                 </p>
//                 <div className="space-y-2">
//                   <a
//                     href={`tel:${weddingConfig.groomFamily.primaryPhone}`}
//                     className="flex items-center gap-3 p-3 hover:bg-[rgba(201,168,76,0.05)] transition-colors"
//                     style={{ border: "1px solid rgba(201,168,76,0.15)" }}
//                   >
//                     <Phone size={14} className="text-[#C9A84C] shrink-0" />
//                     <span className="font-sans text-[#3C2415] text-sm">{weddingConfig.groomFamily.contact}</span>
//                   </a>
//                   <a
//                     href={whatsappUrl(weddingConfig.rsvp.groomWhatsapp, whatsappMessage)}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="flex items-center gap-3 p-3 transition-colors"
//                     style={{ background: "rgba(37,211,102,0.08)", border: "1px solid rgba(37,211,102,0.2)" }}
//                   >
//                     <MessageCircle size={14} className="text-green-600 shrink-0" />
//                     <span className="font-sans text-green-700 text-sm">{t.rsvp.whatsappGroom}</span>
//                   </a>
//                 </div>
//               </div>

//               {/* Bride's family */}
//               <div>
//                 <p className="font-sans text-[#9C8E82] uppercase tracking-[0.2em] text-xs mb-3">
//                   {t.rsvp.brideSideLabel}
//                 </p>
//                 <div className="space-y-2">
//                   <a
//                     href={`tel:${weddingConfig.brideFamily.primaryPhone}`}
//                     className="flex items-center gap-3 p-3 hover:bg-[rgba(201,168,76,0.05)] transition-colors"
//                     style={{ border: "1px solid rgba(201,168,76,0.15)" }}
//                   >
//                     <Phone size={14} className="text-[#C9A84C] shrink-0" />
//                     <span className="font-sans text-[#3C2415] text-sm">{weddingConfig.brideFamily.contact}</span>
//                   </a>
//                   <a
//                     href={whatsappUrl(weddingConfig.rsvp.brideWhatsapp, whatsappMessage)}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="flex items-center gap-3 p-3 transition-colors"
//                     style={{ background: "rgba(37,211,102,0.08)", border: "1px solid rgba(37,211,102,0.2)" }}
//                   >
//                     <MessageCircle size={14} className="text-green-600 shrink-0" />
//                     <span className="font-sans text-green-700 text-sm">{t.rsvp.whatsappBride}</span>
//                   </a>
//                 </div>
//               </div>
//             </div>

//             {/* Quote card */}
//             <div
//               className="p-8 text-center"
//               style={{
//                 background: "linear-gradient(145deg, #3C2415, #6B2D3E)",
//                 border: "1px solid rgba(201,168,76,0.25)",
//               }}
//             >
//               <p
//                 className="font-script text-[#E8C97A]/90 leading-relaxed"
//                 style={{ fontSize: "clamp(1.2rem, 3vw, 1.75rem)" }}
//               >
//                 {t.rsvp.quote}
//               </p>
//               <p className="font-sans text-[#C9A84C]/70 text-xs uppercase tracking-widest mt-4">
//                 {t.rsvp.quoteAuthor}
//               </p>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }
