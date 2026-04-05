/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Code2, 
  Layout, 
  Smartphone, 
  Rocket, 
  CheckCircle2, 
  ArrowRight, 
  Star,
  Users,
  Zap,
  Globe,
  Mail,
  Phone,
  MapPin,
  Languages
} from "lucide-react";
import { useState, useEffect, createContext, useContext } from "react";

const translations = {
  en: {
    nav: {
      services: "Services",
      portfolio: "Portfolio",
      about: "About",
      contact: "Contact"
    },
    hero: {
      tag: "Nexus Digital Showcase",
      title: "Crafting Digital Excellence One Project at a Time",
      subtitle: "Explore our journey in building high-performance websites and digital experiences. This is our personal space to showcase our craft and vision.",
      cta: "Explore Portfolio"
    },
    services: {
      title: "What We Do",
      subtitle: "A look into the core services that define our agency's technical capabilities.",
      web: "Web Development",
      webDesc: "Custom-built, scalable web applications using the latest technologies like React and Node.js.",
      ui: "UI/UX Design",
      uiDesc: "User-centric designs that are beautiful, intuitive, and focused on driving conversions.",
      mobile: "Mobile Solutions",
      mobileDesc: "Responsive web designs and mobile apps that provide a seamless experience on any device.",
      ecommerce: "E-commerce",
      ecommerceDesc: "High-performance online stores built to maximize sales and streamline your operations."
    },
    contact: {
      title: "Contact Us",
      subtitle: "We're here to help transform your digital vision into reality. Contact us today to discuss your next project.",
      phone: "Phone",
      email: "Email",
      location: "Location",
      locationVal: "Cairo, Egypt",
      name: "Name",
      namePlaceholder: "Your Name",
      emailLabel: "Email",
      message: "Message",
      messagePlaceholder: "How can we help?",
      send: "Send Message",
      success: "Thank you! We will get back to you soon.",
      error: "Error sending message, please try again."
    }
  },
  ar: {
    nav: {
      services: "خدماتنا",
      portfolio: "أعمالنا",
      about: "عن الشركة",
      contact: "اتصل بنا"
    },
    hero: {
      tag: "معرض نيكسوس الرقمي",
      title: "نصنع التميز الرقمي مشروعاً تلو الآخر",
      subtitle: "استكشف رحلتنا في بناء مواقع وتجارب رقمية عالية الأداء. هذا هو مساحنا الخاصة لعرض حرفتنا ورؤيتنا.",
      cta: "استكشف أعمالنا"
    },
    services: {
      title: "ماذا نفعل",
      subtitle: "نظرة على الخدمات الأساسية التي تحدد القدرات التقنية لوكالتنا.",
      web: "تطوير الويب",
      webDesc: "تطبيقات ويب مخصصة وقابلة للتوسع باستخدام أحدث التقنيات مثل React و Node.js.",
      ui: "تصميم واجهة المستخدم",
      uiDesc: "تصاميم تركز على المستخدم، جميلة وبسيطة، وتركز على زيادة التحويلات.",
      mobile: "حلول الهاتف المحمول",
      mobileDesc: "تصاميم ويب متجاوبة وتطبيقات هاتف توفر تجربة سلسة على أي جهاز.",
      ecommerce: "التجارة الإلكترونية",
      ecommerceDesc: "متاجر إلكترونية عالية الأداء مصممة لزيادة المبيعات وتبسيط عملياتك.",
    },
    contact: {
      title: "تواصل معنا",
      subtitle: "نحن هنا لمساعدتك في تحويل رؤيتك الرقمية إلى واقع. تواصل معنا اليوم لمناقشة مشروعك القادم.",
      phone: "الهاتف",
      email: "البريد الإلكتروني",
      location: "الموقع",
      locationVal: "القاهرة، مصر",
      name: "الاسم",
      namePlaceholder: "اسمك الكريم",
      emailLabel: "البريد الإلكتروني",
      message: "الرسالة",
      messagePlaceholder: "كيف يمكننا مساعدتك؟",
      send: "إرسال الرسالة",
      success: "شكراً لك! سنتواصل معك قريباً.",
      error: "حدث خطأ أثناء الإرسال، يرجى المحاولة لاحقاً."
    }
  }
};

const LanguageContext = createContext({
  lang: "en",
  setLang: (l: string) => {},
  t: translations.en
});

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { lang, setLang, t } = useContext(LanguageContext);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-slate-950/80 backdrop-blur-md py-4 border-b border-white/5" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
            <Rocket className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight">Nexus<span className="text-blue-500">Digital</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#services" className="hover:text-white transition-colors">{t.nav.services}</a>
          <a href="#portfolio" className="hover:text-white transition-colors">{t.nav.portfolio}</a>
          <a href="#about" className="hover:text-white transition-colors">{t.nav.about}</a>
          <a href="#contact" className="hover:text-white transition-colors">{t.nav.contact}</a>
          <button 
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
            className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg hover:bg-white/10 transition-colors border border-white/10"
          >
            <Languages className="w-4 h-4" />
            <span>{lang === "en" ? "العربية" : "English"}</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  const { t } = useContext(LanguageContext);
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px]" />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20">
            {t.hero.tag}
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
            {t.hero.title}
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            {t.hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#portfolio" className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2">
              {t.hero.cta} <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-20 relative"
        >
          <div className="glass-card p-2 md:p-4 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426" 
              alt="Agency Showcase" 
              className="rounded-xl w-full h-auto shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const { t } = useContext(LanguageContext);
  const services = [
    {
      icon: <Code2 className="w-8 h-8 text-blue-500" />,
      title: t.services.web,
      desc: t.services.webDesc
    },
    {
      icon: <Layout className="w-8 h-8 text-purple-500" />,
      title: t.services.ui,
      desc: t.services.uiDesc
    },
    {
      icon: <Smartphone className="w-8 h-8 text-pink-500" />,
      title: t.services.mobile,
      desc: t.services.mobileDesc
    },
    {
      icon: <Globe className="w-8 h-8 text-cyan-500" />,
      title: t.services.ecommerce,
      desc: t.services.ecommerceDesc
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">{t.services.title}</h2>
          <p className="text-slate-400 max-w-xl mx-auto">{t.services.subtitle}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="glass-card p-8 hover:bg-white/10 transition-colors"
            >
              <div className="mb-6">{s.icon}</div>
              <h3 className="text-xl font-bold mb-3">{s.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const { t } = useContext(LanguageContext);
  const projects = [
    {
      title: "Fintech Dashboard",
      category: "Web App",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000"
    },
    {
      title: "E-commerce Platform",
      category: "E-commerce",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1000"
    },
    {
      title: "SaaS Landing Page",
      category: "Design",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000"
    }
  ];

  return (
    <section id="portfolio" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">{t.nav.portfolio}</h2>
          <p className="text-slate-400 max-w-xl">A collection of projects that represent our commitment to quality and innovation.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl mb-6">
                <img 
                  src={p.image} 
                  alt={p.title} 
                  className="w-full h-[300px] object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-blue-500 text-sm font-medium mb-1">{p.category}</p>
              <h3 className="text-xl font-bold">{p.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "James Wilson",
      role: "CEO at TechFlow",
      text: "Nexus Digital transformed our online presence. Their technical expertise is unmatched in the industry.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      name: "Michael Chen",
      role: "Founder of Bloom",
      text: "The team's attention to detail is incredible. They delivered a complex platform that exceeded our expectations.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150"
    },
    {
      name: "David Smith",
      role: "Marketing Director",
      text: "Working with them was a breeze. They brought our vision to life with stunning design and performance.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150"
    }
  ];

  return (
    <section className="py-24 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Client Feedback</h2>
          <div className="flex justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />)}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="glass-card p-8">
              <p className="text-slate-300 italic mb-8">"{r.text}"</p>
              <div className="flex items-center gap-4">
                <img src={r.avatar} alt={r.name} className="w-12 h-12 rounded-full" referrerPolicy="no-referrer" />
                <div>
                  <p className="font-bold">{r.name}</p>
                  <p className="text-slate-500 text-sm">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  const { t } = useContext(LanguageContext);
  return (
    <section id="about" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000" 
              alt="Our Team" 
              className="rounded-2xl shadow-2xl relative z-10"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-blue-600/20 rounded-full blur-3xl -z-10" />
          </div>
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">{t.nav.about}</h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Nexus Digital is a personal project of passion and technical excellence. 
              We focus on creating digital products that are not only functional but also 
              push the boundaries of design and performance.
            </p>
            <div className="space-y-4">
              {[
                { icon: <Zap className="w-5 h-5 text-blue-500" />, text: "Commitment to performance" },
                { icon: <Users className="w-5 h-5 text-purple-500" />, text: "Collaborative approach" },
                { icon: <Star className="w-5 h-5 text-pink-500" />, text: "High design standards" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="font-medium text-slate-200">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const { t } = useContext(LanguageContext);
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="py-24 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">{t.contact.title}</h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              {t.contact.subtitle}
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600/10 rounded-xl flex items-center justify-center border border-blue-500/20">
                  <Phone className="text-blue-500 w-6 h-6" />
                </div>
                <div>
                  <p className="text-slate-500 text-sm">{t.contact.phone}</p>
                  <p className="text-xl font-bold text-slate-200">01067677957</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-600/10 rounded-xl flex items-center justify-center border border-purple-500/20">
                  <Mail className="text-purple-500 w-6 h-6" />
                </div>
                <div>
                  <p className="text-slate-500 text-sm">{t.contact.emailLabel}</p>
                  <p className="text-xl font-bold text-slate-200">hello@nexusdigital.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-pink-600/10 rounded-xl flex items-center justify-center border border-pink-500/20">
                  <MapPin className="text-pink-500 w-6 h-6" />
                </div>
                <div>
                  <p className="text-slate-500 text-sm">{t.contact.location}</p>
                  <p className="text-xl font-bold text-slate-200">{t.contact.locationVal}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 md:p-10"
          >
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-blue-600/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="text-blue-500 w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold mb-2">{t.contact.success}</h3>
                <button onClick={() => setSubmitted(false)} className="text-blue-500 hover:underline mt-4">
                  Send another message
                </button>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">{t.contact.name}</label>
                    <input 
                      name="name"
                      type="text" 
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
                      placeholder={t.contact.namePlaceholder}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">{t.contact.emailLabel}</label>
                    <input 
                      name="email"
                      type="email" 
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
                      placeholder="example@mail.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">{t.contact.message}</label>
                  <textarea 
                    name="message"
                    rows={4}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    placeholder={t.contact.messagePlaceholder}
                  />
                </div>
                <button type="submit" className="btn-primary w-full">
                  {t.contact.send}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-12 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Rocket className="text-white w-5 h-5" />
          </div>
          <span className="text-lg font-bold tracking-tight">Nexus<span className="text-blue-500">Digital</span></span>
        </div>
      </div>
      <div className="mt-12 text-center text-slate-600 text-sm">
        © {new Date().getFullYear()} Nexus Digital Agency. Personal Showcase.
      </div>
    </div>
  </footer>
);

export default function App() {
  const [lang, setLang] = useState("en");
  const t = translations[lang as keyof typeof translations];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      <div className={`min-h-screen selection:bg-blue-500/30 ${lang === 'ar' ? 'rtl' : 'ltr'}`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <Navbar />
        <main>
          <Hero />
          <Services />
          <Portfolio />
          <Testimonials />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageContext.Provider>
  );
}
