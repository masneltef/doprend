'use client'
import { ArrowRight, Users, Target, Eye, CheckCircle, X, ChevronDown, Sparkles, Globe, Zap, Languages, Send, User, Mail, MessageCircle } from 'lucide-react'
import { useState } from 'react'

const translations = {
  fr: {
    nav: {
      services: "Services",
      about: "À propos", 
      contact: "Contact"
    },
    hero: {
      title: "Doprend",
      subtitle: "Services",
      description: "Transformez vos idées en succès durable avec des solutions stratégiques personnalisées",
      cta1: "Découvrir nos services",
      cta2: "Commencer maintenant"
    },
    clients: {
      title: "Ils nous font confiance",
      subtitle: "Plus de 40 entreprises à travers l'Afrique"
    },
    mission: {
      title: "Mission",
      content: "Aider les entrepreneurs et startups à structurer, développer et faire croître leur entreprise en Afrique grâce à des solutions stratégiques et un accompagnement personnalisé."
    },
    vision: {
      title: "Vision", 
      content: "Être le partenaire de référence des entrepreneurs en Afrique, transformant leurs idées en entreprises prospères et durables."
    },
    services: {
      title: "Nos Services",
      subtitle: "Solutions complètes pour accompagner votre croissance",
      learnMore: "En savoir plus",
      consulting: {
        title: "Consulting",
        desc: "Guidance stratégique pour entrepreneurs",
        details: "Nous offrons des conseils stratégiques personnalisés pour structurer votre entreprise, optimiser vos processus et accélérer votre croissance. Nos experts vous accompagnent dans l'analyse de marché, la planification stratégique et l'optimisation opérationnelle.",
        features: ["Audit complet", "Stratégie sur mesure", "Accompagnement 1-on-1", "Plan d'action détaillé"]
      },
      formation: {
        title: "Formation",
        desc: "Programmes de développement des compétences", 
        details: "Nos programmes de formation couvrent les compétences essentielles pour les entrepreneurs modernes : leadership, marketing digital, gestion financière et développement commercial. Formations en ligne et ateliers pratiques.",
        features: ["Cours en ligne interactifs", "Ateliers pratiques", "Certification", "Suivi personnalisé"]
      },
      business: {
        title: "Business Dev",
        desc: "Stratégies de croissance d'entreprise",
        details: "Développez votre entreprise avec nos stratégies éprouvées. De l'identification d'opportunités de marché à l'expansion commerciale, nous vous aidons à atteindre vos objectifs de croissance.",
        features: ["Analyse de marché", "Plan de croissance", "Développement commercial", "Partenariats stratégiques"]
      },
      digital: {
        title: "Digital",
        desc: "Transformation numérique moderne",
        details: "Modernisez votre entreprise avec les dernières technologies. Nous vous accompagnons dans votre transformation digitale : présence en ligne, automatisation des processus et outils collaboratifs.",
        features: ["Site web professionnel", "Automatisation", "Outils collaboratifs", "Présence digitale"]
      },
      included: "Ce qui est inclus :",
      startService: "Commencer ce service"
    },
    cta: {
      title: "Prêt à transformer votre vision ?",
      subtitle: "Rejoignez les entrepreneurs qui font confiance à notre expertise pour leur croissance",
      button: "Démarrer maintenant"
    },
    contact: {
      title: "Contactez-nous",
      name: "Nom complet",
      email: "Adresse email",
      phone: "Numéro de téléphone",
      company: "Entreprise",
      service: "Service d'intérêt",
      message: "Votre message",
      send: "Envoyer le message",
      namePlaceholder: "Votre nom complet",
      emailPlaceholder: "votre@email.com",
      phonePlaceholder: "+237 XXX XXX XXX",
      companyPlaceholder: "Nom de votre entreprise",
      messagePlaceholder: "Décrivez votre projet ou vos besoins..."
    },
    footer: {
      tagline: "Votre partenaire pour un succès durable en Afrique",
      copyright: "© 2024 Doprend Services. Tous droits réservés."
    }
  },
  en: {
    nav: {
      services: "Services",
      about: "About",
      contact: "Contact"
    },
    hero: {
      title: "Doprend",
      subtitle: "Services", 
      description: "Transform your ideas into lasting success with personalized strategic solutions",
      cta1: "Discover our services",
      cta2: "Get started now"
    },
    clients: {
      title: "They trust us",
      subtitle: "Over 40 companies across Africa"
    },
    mission: {
      title: "Mission",
      content: "Help entrepreneurs and startups structure, develop and grow their business in Africa through strategic solutions, personalized support and practical advice."
    },
    vision: {
      title: "Vision",
      content: "Be the reference partner for entrepreneurs in Africa, offering innovative and strategic solutions that transform their ideas into prosperous and sustainable businesses."
    },
    services: {
      title: "Our Services", 
      subtitle: "Complete solutions to support your growth",
      learnMore: "Learn more",
      consulting: {
        title: "Consulting",
        desc: "Strategic guidance for entrepreneurs",
        details: "We offer personalized strategic advice to structure your business, optimize your processes and accelerate your growth. Our experts support you in market analysis, strategic planning and operational optimization.",
        features: ["Complete audit", "Tailored strategy", "1-on-1 support", "Detailed action plan"]
      },
      formation: {
        title: "Training",
        desc: "Skills development programs",
        details: "Our training programs cover essential skills for modern entrepreneurs: leadership, digital marketing, financial management and business development. Online courses and practical workshops.",
        features: ["Interactive online courses", "Practical workshops", "Certification", "Personal follow-up"]
      },
      business: {
        title: "Business Dev",
        desc: "Business growth strategies", 
        details: "Develop your business with our proven strategies. From identifying market opportunities to commercial expansion, we help you achieve your growth objectives.",
        features: ["Market analysis", "Growth plan", "Business development", "Strategic partnerships"]
      },
      digital: {
        title: "Digital",
        desc: "Modern digital transformation",
        details: "Modernize your business with the latest technologies. We support you in your digital transformation: online presence, process automation and collaborative tools.",
        features: ["Professional website", "Automation", "Collaborative tools", "Digital presence"]
      },
      included: "What's included:",
      startService: "Start this service"
    },
    cta: {
      title: "Ready to transform your vision?",
      subtitle: "Join entrepreneurs who trust our expertise for their growth",
      button: "Start now"
    },
    contact: {
      title: "Contact us",
      name: "Full name",
      email: "Email address", 
      phone: "Phone number",
      company: "Company",
      service: "Service of interest",
      message: "Your message",
      send: "Send message",
      namePlaceholder: "Your full name",
      emailPlaceholder: "your@email.com", 
      phonePlaceholder: "+237 XXX XXX XXX",
      companyPlaceholder: "Your company name",
      messagePlaceholder: "Describe your project or needs..."
    },
    footer: {
      tagline: "Your partner for lasting success in Africa",
      copyright: "© 2024 Doprend Services. All rights reserved."
    }
  }
}

export default function Home() {
  const [selectedService, setSelectedService] = useState<number | null>(null)
  const [showContactForm, setShowContactForm] = useState(false)
  const [language, setLanguage] = useState<'fr' | 'en'>('fr')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '', 
    service: '',
    message: ''
  })

  const t = translations[language]
  const clients = ["Campaign Street", "M Beauty", "EJ-Event", "Push", "Softenai Engineering", "Bolo89", "Tataachi", "Lunas", "WM Beauty", "IRCI"]
  
  const services = [
    { 
      title: t.services.consulting.title,
      icon: <Users className="w-8 h-8" />, 
      desc: t.services.consulting.desc,
      details: t.services.consulting.details,
      features: t.services.consulting.features
    },
    { 
      title: t.services.formation.title,
      icon: <Target className="w-8 h-8" />, 
      desc: t.services.formation.desc,
      details: t.services.formation.details,
      features: t.services.formation.features
    },
    { 
      title: t.services.business.title,
      icon: <CheckCircle className="w-8 h-8" />, 
      desc: t.services.business.desc,
      details: t.services.business.details,
      features: t.services.business.features
    },
    { 
      title: t.services.digital.title,
      icon: <Eye className="w-8 h-8" />, 
      desc: t.services.digital.desc,
      details: t.services.digital.details,
      features: t.services.digital.features
    }
  ]

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert(language === 'fr' ? 'Message envoyé avec succès!' : 'Message sent successfully!')
    setShowContactForm(false)
    setFormData({ name: '', email: '', phone: '', company: '', service: '', message: '' })
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-white overflow-hidden">
      
      {/* Floating Navigation */}
      <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 bg-white/80 backdrop-blur-lg rounded-full px-8 py-3 shadow-lg border border-blue-100">
        <div className="flex items-center space-x-6">
          <button onClick={() => scrollToSection('services')} className="text-blue-600 hover:text-blue-800 font-medium transition-colors">{t.nav.services}</button>
          <button onClick={() => scrollToSection('about')} className="text-blue-600 hover:text-blue-800 font-medium transition-colors">{t.nav.about}</button>
          <button onClick={() => setShowContactForm(true)} className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition-all hover:scale-105">{t.nav.contact}</button>
          <button 
            onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium transition-colors"
          >
            <Languages className="w-4 h-4" />
            {language === 'fr' ? 'EN' : 'FR'}
          </button>
        </div>
      </nav>

      {/* Hero with Animated Background */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-5xl text-center space-y-8 text-white">          
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-tight">
            {t.hero.title}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-white">
              {t.hero.subtitle}
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed font-light">
            {t.hero.description.split('succès durable').length > 1 ? (
              <>
                {t.hero.description.split('succès durable')[0]}
                <span className="font-semibold text-white">
                  {language === 'fr' ? 'succès durable' : 'lasting success'}
                </span>
                {t.hero.description.split('succès durable')[1] || t.hero.description.split('lasting success')[1]}
              </>
            ) : (
              <>
                {t.hero.description.split('lasting success')[0]}
                <span className="font-semibold text-white">lasting success</span>
                {t.hero.description.split('lasting success')[1]}
              </>
            )}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <button 
              onClick={() => scrollToSection('services')}
              className="group bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-blue-50 transition-all hover:scale-105 hover:shadow-xl inline-flex items-center gap-3"
            >
              <Globe className="w-5 h-5" />
              {t.hero.cta1}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => setShowContactForm(true)}
              className="group border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all hover:scale-105 backdrop-blur-sm inline-flex items-center gap-3"
            >
              <Zap className="w-5 h-5" />
              {t.hero.cta2}
            </button>
          </div>
          
          <button 
            onClick={() => scrollToSection('clients')}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce"
          >
            <ChevronDown className="w-6 h-6" />
          </button>
        </div>
      </section>

      {/* Clients with Animation */}
      <section id="clients" className="py-24 px-6 bg-white relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600"></div>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.clients.title}</h2>
            <p className="text-gray-600 text-lg">{t.clients.subtitle}</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {clients.map((client, i) => (
              <div 
                key={i} 
                className="group bg-gradient-to-br from-blue-50 to-white p-6 rounded-2xl hover:shadow-xl transition-all duration-500 hover:scale-105 border border-blue-100 cursor-pointer"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <span className="text-gray-700 font-semibold group-hover:text-blue-600 transition-colors">{client}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section id="about" className="py-24 px-6 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16">
            <div className="group">
              <div className="bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-blue-100 hover:scale-105">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center mr-4 group-hover:rotate-12 transition-transform">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900">{t.mission.title}</h3>
                </div>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {t.mission.content}
                </p>
              </div>
            </div>
            <div className="group">
              <div className="bg-white p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-blue-100 hover:scale-105">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center mr-4 group-hover:rotate-12 transition-transform">
                    <Eye className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900">{t.vision.title}</h3>
                </div>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {t.vision.content}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services with Modal */}
      <section id="services" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">{t.services.title}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              {t.services.subtitle}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, i) => (
              <div 
                key={i} 
                onClick={() => setSelectedService(i)}
                className="group bg-gradient-to-br from-white to-blue-50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer border border-blue-100 hover:scale-105 hover:-translate-y-2"
              >
                <div className="text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">{service.desc}</p>
                <div className="flex items-center text-blue-600 font-semibold group-hover:gap-3 transition-all">
                  {t.services.learnMore}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA with Light Blue Background */}
      <section className="py-24 px-6 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-4xl mx-auto text-center space-y-8 text-white">
          <h2 className="text-5xl font-bold mb-6">{t.cta.title}</h2>
          <p className="text-xl text-blue-100 leading-relaxed">
            {t.cta.subtitle}
          </p>
          <button 
            onClick={() => setShowContactForm(true)}
            className="group bg-white text-blue-600 px-12 py-5 rounded-full font-bold text-lg hover:bg-blue-50 transition-all hover:scale-105 hover:shadow-2xl inline-flex items-center gap-4"
          >
            <Sparkles className="w-6 h-6" />
            {t.cta.button}
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-16 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h3 className="text-2xl font-bold text-white">Doprend Services</h3>
          <p className="text-gray-400">{t.footer.tagline}</p>
          <div className="flex justify-center space-x-8 text-gray-400 text-sm">
            <span>contact@doprendservices.com</span>
            <span>•</span>
            <span>Cameroun, Afrique</span>
          </div>
          <p className="text-gray-500 text-xs">{t.footer.copyright}</p>
        </div>
      </footer>

      {/* Service Modal */}
      {selectedService !== null && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-auto shadow-2xl transform animate-in zoom-in-95 duration-300">
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white">
                    {services[selectedService].icon}
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900">{services[selectedService].title}</h3>
                </div>
                <button 
                  onClick={() => setSelectedService(null)}
                  className="w-10 h-10 bg-red-100 hover:bg-red-200 text-red-600 rounded-full flex items-center justify-center transition-colors shadow-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                {services[selectedService].details}
              </p>
              
              <div className="space-y-4 mb-8">
                <h4 className="text-xl font-semibold text-gray-900">{t.services.included}</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  {services[selectedService].features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <button 
                onClick={() => {
                  setSelectedService(null)
                  setShowContactForm(true)
                }}
                className="w-full bg-blue-600 text-white py-4 rounded-2xl font-semibold hover:bg-blue-700 transition-colors"
              >
                {t.services.startService}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Enhanced Contact Modal */}
      {showContactForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-auto shadow-2xl transform animate-in zoom-in-95 duration-300">
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{t.contact.title}</h3>
                </div>
                <button 
                  onClick={() => setShowContactForm(false)}
                  className="w-10 h-10 bg-red-100 hover:bg-red-200 text-red-600 rounded-full flex items-center justify-center transition-colors shadow-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">{t.contact.name} *</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder={t.contact.namePlaceholder}
                        required
                        className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-gray-500" 
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">{t.contact.phone}</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder={t.contact.phonePlaceholder}
                      className="w-full px-4 py-4 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-gray-500" 
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">{t.contact.email} *</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder={t.contact.emailPlaceholder}
                      required
                      className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-gray-500" 
                    />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">{t.contact.company}</label>
                    <input 
                      type="text" 
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder={t.contact.companyPlaceholder}
                      className="w-full px-4 py-4 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-gray-500" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-3">{t.contact.service}</label>
                    <select 
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full px-4 py-4 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    >
                      <option value="">- {language === 'fr' ? 'Sélectionner' : 'Select'} -</option>
                      {services.map((service, i) => (
                        <option key={i} value={service.title}>{service.title}</option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">{t.contact.message} *</label>
                  <div className="relative">
                    <MessageCircle className="absolute left-4 top-4 text-gray-400 w-5 h-5" />
                    <textarea 
                      rows={4} 
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder={t.contact.messagePlaceholder}
                      required
                      className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none placeholder:text-gray-500"
                    ></textarea>
                  </div>
                </div>
                
                <button 
                  type="submit"
                  className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all hover:scale-105 hover:shadow-xl inline-flex items-center justify-center gap-3"
                >
                  <Send className="w-5 h-5" />
                  {t.contact.send}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}