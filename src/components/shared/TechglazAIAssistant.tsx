"use client";

import React, { useState, useRef, useEffect } from "react";
import { X, Send, Bot, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  link?: { href: string; label: string };
}

// ─── Conversational Brain ────────────────────────────────────────────────────

type Intent = {
  patterns: string[];
  hi: string;
  en: string;
  link?: { href: string; label: string; labelHi: string };
};

const intents: Intent[] = [
  // ── Greetings ──
  {
    patterns: ["hello", "hi", "hey", "namaste", "नमस्ते", "हेलो", "hii", "howdy", "good morning", "good afternoon", "good evening"],
    en: "Hello! 👋 Welcome to Techglaz Labs! I'm your AI buddy. You can ask me about courses, fees, placements, IIT/CDAC mentorship, or certificate verification. How can I help you today?",
    hi: "नमस्ते! 👋 टेकग्लाज़ लैब्स में आपका स्वागत है! मैं आपका AI सहायक हूँ। आप कोर्स, फ़ीस, प्लेसमेंट, IIT/CDAC मेंटॉरशिप या सर्टिफिकेट के बारे में पूछ सकते हैं!",
  },

  // ── How are you ──
  {
    patterns: ["how are you", "how r u", "what's up", "whats up", "kya haal", "kaise ho", "kaisa hai", "आप कैसे हैं"],
    en: "I'm doing great, thanks for asking! 😊 Always ready to help you explore Techglaz training programs. What would you like to know?",
    hi: "मैं बिल्कुल ठीक हूँ, धन्यवाद! 😊 आपकी मदद के लिए हमेशा तैयार हूँ। आप क्या जानना चाहते हैं?",
  },

  // ── Who are you / About the bot ──
  {
    patterns: ["who are you", "what are you", "tell me about yourself", "aap kaun ho", "तुम कौन हो", "bot", "ai assistant", "techglaz ai"],
    en: "I'm Techglaz AI Buddy — your smart assistant for all things Techglaz Labs! I can help you with course recommendations, fees, eligibility, placements, certificate verification, and more. 🤖✨",
    hi: "मैं Techglaz AI Buddy हूँ — टेकग्लाज़ लैब्स का स्मार्ट सहायक! कोर्स, फ़ीस, पात्रता, प्लेसमेंट, सर्टिफिकेट सत्यापन और बहुत कुछ में मैं आपकी मदद कर सकता हूँ। 🤖✨",
  },

  // ── What is Techglaz ──
  {
    patterns: ["what is techglaz", "about techglaz", "techglaz labs", "tell me about techglaz", "techglaz kya hai", "टेकग्लाज़ क्या है"],
    en: "Techglaz Labs Private Limited is a premium engineering training institute based in Bhagalpur, Bihar. We offer specialized programs in CSE/IT, ECE, Electrical, Mechanical, and Civil Engineering — in collaboration with IITs, CDAC, and Cyber Cells. 🏛️",
    hi: "टेकग्लाज़ लैब्स प्राइवेट लिमिटेड भागलपुर, बिहार स्थित एक प्रीमियम इंजीनियरिंग प्रशिक्षण संस्थान है। हम IITs, CDAC और साइबर सेल के सहयोग से CSE/IT, ECE, इलेक्ट्रिकल, मैकेनिकल और सिविल इंजीनियरिंग में विशेष कार्यक्रम प्रदान करते हैं। 🏛️",
    link: { href: "/about", label: "Learn More About Us ➔", labelHi: "हमारे बारे में जानें ➔" },
  },

  // ── Certificate Verification ──
  {
    patterns: ["verify", "certificate", "सर्टिफिकेट", "वेरीफाई", "praman patra", "प्रमाणपत्र", "verify certificate", "check certificate", "certificate id", "tg-"],
    en: "To verify a Techglaz certificate, visit our official Certificate Verification Portal and enter your Certificate ID or Registration Number printed on your certificate. You'll instantly see the full verified credential. ✅",
    hi: "टेकग्लाज़ सर्टिफिकेट सत्यापित करने के लिए, हमारे आधिकारिक सत्यापन पोर्टल पर जाएं और अपने प्रमाणपत्र पर अंकित Certificate ID या पंजीकरण संख्या दर्ज करें। आपको तुरंत पूरी सत्यापित जानकारी दिखेगी। ✅",
    link: { href: "https://techglaz.com/certificate-verification/", label: "Open Verification Portal ➔", labelHi: "सत्यापन पोर्टल खोलें ➔" },
  },

  // ── Courses / Tracks ──
  {
    patterns: ["course", "courses", "track", "training", "program", "programs", "कोर्स", "पाठ्यक्रम", "प्रशिक्षण", "which course", "best course", "suggest"],
    en: "We offer specialized tracks across: \n• CSE/IT: Full-Stack Web Dev, AI/ML, Cybersecurity\n• ECE: VLSI Design, IoT, Embedded Systems\n• Electrical: Power Systems, VLSI Verification\n• Mechanical: CATIA 3D, CAD/CAM\n• Civil: AutoCAD, Structural Analysis\n\nUse our Career Path Finder to get personalized recommendations! 🎯",
    hi: "हम निम्न क्षेत्रों में विशेष ट्रैक्स प्रदान करते हैं:\n• CSE/IT: Full-Stack Web Dev, AI/ML, साइबरसिक्योरिटी\n• ECE: VLSI डिज़ाइन, IoT, Embedded Systems\n• इलेक्ट्रिकल: Power Systems, VLSI Verification\n• मैकेनिकल: CATIA 3D, CAD/CAM\n• सिविल: AutoCAD, Structural Analysis\n\nव्यक्तिगत सुझाव के लिए Career Path Finder उपयोग करें! 🎯",
    link: { href: "/career-path-finder", label: "Launch Career Path Finder 🎯", labelHi: "करियर पथ खोजें 🎯" },
  },

  // ── Fees / Cost ──
  {
    patterns: ["fee", "fees", "cost", "price", "pricing", "how much", "kitna paisa", "फ़ीस", "कितना", "खर्च", "charge", "charges"],
    en: "Course fees vary by program and duration. To get an accurate fee structure tailored to your selected track, please contact our admissions team directly. We also offer scholarship options for deserving students! 💰",
    hi: "कोर्स की फ़ीस प्रोग्राम और अवधि के अनुसार अलग-अलग होती है। आपके चुने हुए ट्रैक के लिए सटीक शुल्क संरचना जानने के लिए कृपया हमारी प्रवेश टीम से सीधे संपर्क करें। हम योग्य छात्रों के लिए छात्रवृत्ति विकल्प भी प्रदान करते हैं! 💰",
    link: { href: "/contact", label: "Ask About Fees ➔", labelHi: "फ़ीस के बारे में पूछें ➔" },
  },

  // ── Scholarship ──
  {
    patterns: ["scholarship", "discount", "छात्रवृत्ति", "छूट", "financial aid", "stipend"],
    en: "Yes, Techglaz Labs provides merit-based scholarships and financial assistance for eligible candidates. Contact our admissions team to know eligibility criteria and application details. 🎓",
    hi: "हाँ, टेकग्लाज़ लैब्स योग्य उम्मीदवारों के लिए मेरिट-आधारित छात्रवृत्ति और वित्तीय सहायता प्रदान करता है। पात्रता मानदंड और आवेदन विवरण के लिए हमारी प्रवेश टीम से संपर्क करें। 🎓",
    link: { href: "/contact", label: "Contact for Scholarship Info ➔", labelHi: "छात्रवृत्ति जानकारी के लिए संपर्क करें ➔" },
  },

  // ── Duration ──
  {
    patterns: ["duration", "how long", "weeks", "months", "कितने दिन", "अवधि", "kitne mahine", "kitne din", "time period"],
    en: "Program durations range from 4 weeks (short skill workshops) to 6 months (full professional tracks). Each course page lists the exact duration, schedule, and batch dates. 📅",
    hi: "प्रोग्राम की अवधि 4 सप्ताह (शॉर्ट स्किल वर्कशॉप) से लेकर 6 महीने (पूर्ण प्रोफेशनल ट्रैक) तक होती है। प्रत्येक कोर्स पेज पर सटीक अवधि, शेड्यूल और बैच तारीखें दी गई हैं। 📅",
    link: { href: "/trainings", label: "View All Courses ➔", labelHi: "सभी कोर्स देखें ➔" },
  },

  // ── Eligibility ──
  {
    patterns: ["eligibility", "eligible", "who can apply", "qualification", "पात्रता", "कौन कर सकता", "apply kar sakta", "required", "requirement"],
    en: "Most programs are open to: Engineering students (B.Tech/Diploma), college & school teachers, and working professionals. Specific eligibility (branch, year, etc.) is listed on each course page. 📋",
    hi: "अधिकांश प्रोग्राम इनके लिए खुले हैं: इंजीनियरिंग छात्र (B.Tech/Diploma), कॉलेज और स्कूल शिक्षक, और कार्यरत पेशेवर। विशिष्ट पात्रता (शाखा, वर्ष आदि) प्रत्येक कोर्स पेज पर उपलब्ध है। 📋",
    link: { href: "/trainings", label: "Check Course Eligibility ➔", labelHi: "पात्रता जांचें ➔" },
  },

  // ── Apply / Enrollment ──
  {
    patterns: ["apply", "enroll", "admission", "register", "sign up", "join", "कैसे apply", "आवेदन", "दाखिला", "enrollment", "how to join"],
    en: "Applying is simple! Click 'Apply Now', fill in your details, select your preferred course and track, and submit. Our team will reach out within 24–48 hours to guide you through the next steps. 🚀",
    hi: "आवेदन करना बहुत आसान है! 'Apply Now' पर क्लिक करें, अपनी जानकारी भरें, पसंदीदा कोर्स और ट्रैक चुनें और जमा करें। हमारी टीम 24–48 घंटों के भीतर आपसे संपर्क करेगी। 🚀",
    link: { href: "/apply", label: "Apply Now ➔", labelHi: "अभी आवेदन करें ➔" },
  },

  // ── Placement / Career ──
  {
    patterns: ["placement", "job", "career", "hiring", "recruit", "package", "salary", "placed", "प्लेसमेंट", "नौकरी", "करियर", "job guarantee"],
    en: "Techglaz Labs has an impressive 95% placement rate! We assist trainees with mock interviews, resume building, and direct referrals to our 10+ hiring partners across the tech industry. 💼",
    hi: "टेकग्लाज़ लैब्स की 95% प्लेसमेंट दर है! हम प्रशिक्षुओं को मॉक इंटरव्यू, रिज्यूमे बनाने और 10+ हायरिंग पार्टनर्स के साथ सीधे रेफरल में सहायता करते हैं। 💼",
    link: { href: "/placements", label: "View Placement Records ➔", labelHi: "प्लेसमेंट रिकॉर्ड देखें ➔" },
  },

  // ── IIT / CDAC / Mentorship ──
  {
    patterns: ["iit", "cdac", "mentorship", "mentor", "collaboration", "partner", "collaborat", "मेंटॉर", "सहयोग"],
    en: "Techglaz Labs collaborates with IIT alumni, CDAC engineers, and Cyber Cell experts who mentor trainees on live R&D projects. This gives students industry-grade exposure and credibility. 🏆",
    hi: "टेकग्लाज़ लैब्स IIT alumni, CDAC इंजीनियर और साइबर सेल विशेषज्ञों के साथ सहयोग करता है जो जीवित R&D प्रोजेक्ट्स पर प्रशिक्षुओं को मार्गदर्शन देते हैं। 🏆",
    link: { href: "/partners", label: "View Institutional Partners ➔", labelHi: "संस्थागत भागीदार देखें ➔" },
  },

  // ── Projects ──
  {
    patterns: ["project", "r&d", "research", "live project", "projects", "internship project", "प्रोजेक्ट", "रिसर्च"],
    en: "Students at Techglaz work on real-world R&D projects in domains like AI, IoT, VLSI, Embedded Systems, and Mechanical Design. These projects are mentored by industry experts and add real value to your resume! 💡",
    hi: "टेकग्लाज़ के छात्र AI, IoT, VLSI, Embedded Systems और मैकेनिकल डिज़ाइन जैसे क्षेत्रों में वास्तविक R&D प्रोजेक्ट्स पर काम करते हैं। ये प्रोजेक्ट्स उद्योग विशेषज्ञों द्वारा निर्देशित होते हैं! 💡",
    link: { href: "/projects", label: "View Student Projects ➔", labelHi: "छात्र प्रोजेक्ट देखें ➔" },
  },

  // ── Trainers ──
  {
    patterns: ["trainer", "faculty", "instructor", "teacher", "professor", "who teaches", "प्रशिक्षक", "शिक्षक", "फ़ैकल्टी"],
    en: "Our trainers are distinguished IIT alumni, CDAC certified engineers, Cyber Cell professionals, and industry practitioners with 5–20+ years of experience. 👨‍🏫",
    hi: "हमारे प्रशिक्षक IIT alumni, CDAC प्रमाणित इंजीनियर, साइबर सेल पेशेवर और 5–20+ वर्षों के अनुभव वाले उद्योग विशेषज्ञ हैं। 👨‍🏫",
    link: { href: "/trainers", label: "Meet Our Trainers ➔", labelHi: "हमारे प्रशिक्षकों से मिलें ➔" },
  },

  // ── Batch / Schedule ──
  {
    patterns: ["batch", "schedule", "when", "start", "date", "next batch", "बैच", "शेड्यूल", "कब", "शुरू"],
    en: "New batches start every month! Weekend and weekday batches are available to accommodate students and working professionals. Contact us or check individual course pages for the next batch date. 📆",
    hi: "नए बैच हर महीने शुरू होते हैं! छात्रों और कार्यरत पेशेवरों के लिए वीकेंड और वीकडे बैच उपलब्ध हैं। अगले बैच की तारीख के लिए हमसे संपर्क करें। 📆",
    link: { href: "/trainings", label: "See Batch Details ➔", labelHi: "बैच विवरण देखें ➔" },
  },

  // ── Mode (Online/Offline) ──
  {
    patterns: ["online", "offline", "mode", "hybrid", "remote", "in-person", "ऑनलाइन", "ऑफलाइन", "virtual", "classroom"],
    en: "Techglaz offers both online and offline (in-person) training modes. Hybrid options are also available for select programs. Check each course page for the available delivery mode. 🖥️🏫",
    hi: "टेकग्लाज़ ऑनलाइन और ऑफलाइन (व्यक्तिगत) दोनों प्रशिक्षण मोड प्रदान करता है। चुनिंदा प्रोग्राम के लिए हाइब्रिड विकल्प भी उपलब्ध हैं। 🖥️🏫",
    link: { href: "/trainings", label: "Browse Courses ➔", labelHi: "कोर्स ब्राउज़ करें ➔" },
  },

  // ── Syllabus / Curriculum ──
  {
    patterns: ["syllabus", "curriculum", "topics", "content", "modules", "what will i learn", "पाठ्यक्रम", "विषय", "क्या सीखूंगा"],
    en: "Detailed syllabi are available on each course page. You can also download the syllabus PDF directly from there. Our curricula are updated regularly to match industry demands. 📄",
    hi: "विस्तृत पाठ्यक्रम प्रत्येक कोर्स पेज पर उपलब्ध है। आप वहाँ से सीधे सिलेबस PDF भी डाउनलोड कर सकते हैं। हमारे पाठ्यक्रम उद्योग की माँगों के अनुसार नियमित रूप से अपडेट किए जाते हैं। 📄",
    link: { href: "/trainings", label: "View Syllabi ➔", labelHi: "पाठ्यक्रम देखें ➔" },
  },

  // ── Location / Address ──
  {
    patterns: ["location", "address", "where", "bhagalpur", "bihar", "sabour", "कहाँ", "पता", "जगह", "office"],
    en: "Techglaz Labs is located at: ANK Villa, Near Manorama ITI, Sabour, Bhagalpur, Bihar — 813210. We also offer online programs for students outside Bhagalpur. 📍",
    hi: "टेकग्लाज़ लैब्स यहाँ स्थित है: ANK Villa, मनोरमा ITI के पास, सबौर, भागलपुर, बिहार — 813210। भागलपुर से बाहर के छात्रों के लिए ऑनलाइन प्रोग्राम भी उपलब्ध हैं। 📍",
    link: { href: "/contact", label: "Get Directions ➔", labelHi: "दिशा पाएं ➔" },
  },

  // ── Contact ──
  {
    patterns: ["contact", "phone", "email", "reach", "call", "helpline", "support", "संपर्क", "फ़ोन", "ईमेल", "help"],
    en: "You can reach us at:\n📞 +91 91378 66957\n📧 info@techglaz.tech\n\nOr visit our contact page to send a message directly. We typically respond within a few hours! 😊",
    hi: "आप हमसे यहाँ संपर्क कर सकते हैं:\n📞 +91 91378 66957\n📧 info@techglaz.tech\n\nया सीधे संदेश भेजने के लिए हमारे संपर्क पृष्ठ पर जाएं। हम आमतौर पर कुछ घंटों के भीतर जवाब देते हैं! 😊",
    link: { href: "/contact", label: "Go to Contact Page ➔", labelHi: "संपर्क पृष्ठ पर जाएं ➔" },
  },

  // ── Testimonials / Reviews ──
  {
    patterns: ["testimonial", "review", "feedback", "student review", "experience", "success story", "समीक्षा", "अनुभव", "छात्रों की राय"],
    en: "Hear it from our students! Thousands of trainees have transformed their careers through Techglaz programs. Check out their success stories on our Testimonials page. ⭐",
    hi: "हमारे छात्रों से सुनें! हजारों प्रशिक्षुओं ने टेकग्लाज़ प्रोग्राम के माध्यम से अपने करियर को बदला है। हमारे Testimonials पेज पर उनकी सफलता की कहानियाँ देखें। ⭐",
    link: { href: "/testimonials", label: "Read Student Stories ➔", labelHi: "छात्रों की कहानियाँ पढ़ें ➔" },
  },

  // ── Thank you / Acknowledgement ──
  {
    patterns: ["thank", "thanks", "thank you", "thankyou", "dhanyawad", "shukriya", "धन्यवाद", "शुक्रिया", "great", "awesome", "helpful"],
    en: "You're most welcome! 😊 Feel free to ask anything else. I'm always here to help you make the best choice for your engineering career at Techglaz Labs!",
    hi: "आपका बहुत स्वागत है! 😊 बेझिझक कुछ और पूछें। टेकग्लाज़ लैब्स में आपके इंजीनियरिंग करियर के लिए सर्वोत्तम विकल्प चुनने में मैं हमेशा यहाँ हूँ!",
  },

  // ── Goodbye ──
  {
    patterns: ["bye", "goodbye", "see you", "later", "alvida", "अलविदा", "bye bye", "take care", "cya"],
    en: "Goodbye! 👋 Best of luck with your engineering journey. Don't hesitate to come back if you have more questions. Techglaz Labs is always here for you! 🚀",
    hi: "अलविदा! 👋 आपकी इंजीनियरिंग यात्रा के लिए शुभकामनाएं। अगर कोई और सवाल हो तो बेझिझक वापस आएं। टेकग्लाज़ लैब्स हमेशा आपके लिए यहाँ है! 🚀",
  },
];

// ─── Matching engine ──────────────────────────────────────────────────────────
function matchIntent(query: string, locale: string): { text: string; link?: { href: string; label: string } } {
  const lower = query.toLowerCase();
  for (const intent of intents) {
    if (intent.patterns.some((p) => lower.includes(p))) {
      const link = intent.link
        ? { href: intent.link.href, label: locale === "hi" ? intent.link.labelHi : intent.link.label }
        : undefined;
      return { text: locale === "hi" ? intent.hi : intent.en, link };
    }
  }
  // Fallback
  return {
    text: locale === "hi"
      ? "आपके प्रश्न के लिए धन्यवाद! कृपया और विशिष्ट जानकारी दें या हमारी प्रवेश टीम से सीधे संपर्क करें। 😊"
      : "Thanks for your message! I'm not sure I understood that fully. Try asking about courses, fees, placements, certificates, or contact details. 😊",
    link: { href: "/contact", label: locale === "hi" ? "हमसे संपर्क करें ➔" : "Contact Admissions Team ➔" },
  };
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function TechglazAIAssistant() {
  const { locale } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([
      {
        id: "welcome",
        sender: "bot",
        text: locale === "hi"
          ? "नमस्ते! 👋 मैं Techglaz AI Buddy हूँ। कोर्स, फ़ीस, प्लेसमेंट, IIT/CDAC मेंटॉरशिप या सर्टिफिकेट सत्यापन के बारे में पूछें!"
          : "Hello! 👋 I'm Techglaz AI Buddy. Ask me about courses, fees, placements, IIT/CDAC mentorship, or certificate verification!",
      },
    ]);
  }, [locale]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const quickPrompts = locale === "hi"
    ? [
        { label: "🎯 कोर्स सुझाव", query: "कोर्स" },
        { label: "📜 सर्टिफिकेट", query: "सर्टिफिकेट वेरीफाई" },
        { label: "🏫 IIT/CDAC", query: "IIT CDAC mentorship" },
        { label: "💼 प्लेसमेंट", query: "placement" },
        { label: "📞 संपर्क", query: "contact" },
      ]
    : [
        { label: "🎯 Best Track?", query: "suggest a course" },
        { label: "📜 Verify Cert", query: "verify certificate" },
        { label: "🏫 IIT/CDAC", query: "IIT CDAC mentorship" },
        { label: "💼 Placements", query: "placement" },
        { label: "📞 Contact", query: "contact" },
      ];

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input.trim();
    if (!query) return;

    const userMsg: ChatMessage = { id: Date.now().toString(), sender: "user", text: query };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");

    setTimeout(() => {
      const { text, link } = matchIntent(query, locale);
      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), sender: "bot", text, link },
      ]);
    }, 380);
  };

  return (
    // ⬇ right-[5.5rem] keeps it left of the WhatsApp button (right-6 = 1.5rem + 56px ≈ 5rem)
    <div className="fixed bottom-6 right-[5.5rem] z-50">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-2.5 rounded-full bg-gradient-to-r from-brand-blue-deep to-brand-blue-steel px-4 py-3 text-white shadow-[0_10px_30px_-10px_rgba(43,120,198,0.6)] transition-all hover:scale-105 active:scale-95"
          aria-label="Open AI Assistant"
        >
          <div className="relative">
            <Bot className="h-6 w-6 text-brand-accent animate-pulse" />
            <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-emerald-400 border-2 border-slate-900" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider hidden sm:inline">
            Techglaz AI
          </span>
        </button>
      )}

      {/* Chat Modal — opens upward-left so it never clips off screen */}
      {isOpen && (
        <div className="flex h-[530px] w-[340px] sm:w-[390px] flex-col rounded-3xl border border-slate-800/80 bg-slate-900/95 shadow-2xl backdrop-blur-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 p-4 bg-slate-950/60 rounded-t-3xl">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-brand-blue-deep/30 border border-brand-blue-steel/30 text-brand-accent">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-black text-white flex items-center gap-1.5">
                  Techglaz AI Buddy
                  <Sparkles className="h-3.5 w-3.5 text-brand-accent" />
                </h4>
                <p className="text-[10px] font-semibold text-emerald-400 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                  {locale === "hi" ? "ऑनलाइन • सहायता के लिए तैयार" : "Online • Ready to Assist"}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-xl p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
              aria-label="Close chat"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs sm:text-sm">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-2.5 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                {msg.sender === "bot" && (
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-800 text-brand-accent border border-slate-700">
                    <Bot className="h-4 w-4" />
                  </div>
                )}
                <div
                  className={`max-w-[82%] rounded-2xl p-3 leading-relaxed font-medium whitespace-pre-line ${
                    msg.sender === "user"
                      ? "bg-brand-blue-deep text-white rounded-br-none"
                      : "bg-slate-850 text-slate-200 border border-slate-800 rounded-bl-none"
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.link && (
                    <Link
                      href={msg.link.href}
                      onClick={() => setIsOpen(false)}
                      className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-bold text-[#fbbf24] hover:underline"
                    >
                      {msg.link.label}
                    </Link>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="px-3 py-2 border-t border-slate-800 bg-slate-950/30 flex gap-1.5 overflow-x-auto">
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(p.query)}
                className="shrink-0 rounded-full border border-slate-800 bg-slate-850/80 px-2.5 py-1 text-[10px] font-bold text-slate-300 hover:border-slate-700 hover:text-white transition-colors"
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex items-center gap-2 border-t border-slate-800 p-3 bg-slate-950/60 rounded-b-3xl"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={locale === "hi" ? "अपना प्रश्न यहाँ लिखें..." : "Ask your question here..."}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-blue-steel"
            />
            <button
              type="submit"
              className="rounded-2xl bg-brand-accent p-2 text-slate-950 font-bold transition-all hover:bg-amber-400"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
