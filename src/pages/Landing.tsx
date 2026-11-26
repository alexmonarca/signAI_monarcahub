import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  Check,
  Zap,
  ArrowRight,
  BrainCircuit,
  Palette,
  X,
  Copy,
  ExternalLink,
  Dumbbell,
  Stethoscope,
  GraduationCap,
  Building2,
  Briefcase,
  Users,
  MessageCircle,
  Scale,
  Globe,
  Leaf
} from 'lucide-react';
import { UserProfile } from '../types';
import Logo from '../components/Logo';

type Currency = 'BRL' | 'USD' | 'EUR';
type SelectedModalPlan = 'pro' | 'business';

interface LandingProps {
  profile: UserProfile | null;
}

const translations = {
  BRL: {
    heroTag: 'Menos burocracia. Mais negócios.',
    heroTitle1: 'Seus contratos assinados.',
    heroTitle2: 'Seu negócio em movimento.',
    heroSubtitle: 'Simplifique matrículas, contratos, termos e autorizações com assinaturas eletrônicas e inteligência artificial. Tudo em um só lugar, sem papel e sem complicações.',
    heroIndicators: ['Simples', 'Digital', 'Inteligente'],
    ctaStart: 'Criar conta grátis',
    ctaPricing: 'Ver planos',
    login: 'Entrar',
    startFree: 'Começar Grátis',
    differentialsTitle: 'Uma experiência melhor para você e seus clientes.',
    differentialsSubtitle: 'Tecnologia que simplifica processos e fortalece sua marca.',
    differentials: [
      {
        title: 'Seu cliente assina pelo celular',
        desc: 'Compartilhe o link de assinatura pelo WhatsApp e facilite a formalização de documentos de onde o cliente estiver.'
      },
      {
        title: 'Assinaturas com validade jurídica',
        desc: 'Formalize seus documentos eletronicamente, observando os requisitos da legislação brasileira.'
      },
      {
        title: 'Sua marca. Seu próprio domínio.',
        desc: 'Ofereça uma experiência personalizada com seu logotipo, identidade visual e endereço eletrônico. Nossa tecnologia, sua marca.'
      },
      {
        title: 'Menos papel. Mais produtividade.',
        desc: 'Reduza impressões, deslocamentos e tarefas administrativas. Organize seus documentos em um ambiente digital.'
      }
    ],
    featuresTitle: 'Potencialize sua gestão com IA',
    featuresSubtitle: 'Recursos inteligentes para simplificar documentos, assinaturas e processos administrativos.',
    feature1Title: 'Analista de Contratos IA',
    feature1Desc: 'Nossa IA resume seus documentos e esclarece pontos positivos e de atenção automaticamente.',
    feature2Title: 'Criador de Contratos IA',
    feature2Desc: 'Gere minutas completas em segundos apenas descrevendo o que você precisa.',
    feature3Title: 'Branding Personalizado',
    feature3Desc: 'Insira sua logo e identidade visual em documentos, e-mails e páginas de assinatura.',
    segmentsTitle: 'Para negócios que lidam com pessoas.',
    segmentsSubtitle: 'Diferentes segmentos. A mesma necessidade de simplificar processos.',
    segments: [
      {
        title: 'Academias e studios',
        desc: 'Matrículas, planos e termos de adesão.'
      },
      {
        title: 'Clínicas e consultórios',
        desc: 'Autorizações e termos de consentimento.'
      },
      {
        title: 'Escolas e cursos',
        desc: 'Matrículas e contratos educacionais.'
      },
      {
        title: 'Imobiliárias',
        desc: 'Contratos, propostas e autorizações.'
      },
      {
        title: 'Prestadores de serviços',
        desc: 'Propostas e contratos de prestação de serviços.'
      },
      {
        title: 'Empresas e equipes',
        desc: 'Documentos internos e acordos comerciais.'
      }
    ],
    pricingTitle: 'Planos que acompanham o crescimento do seu negócio.',
    pricingSubtitle: 'Comece gratuitamente e evolua conforme suas necessidades.',
    pricingCustomNotePrefix: 'Precisa de um volume maior de documentos? ',
    pricingCustomNoteLink: 'Entre em contato',
    pricingCustomNoteSuffix: ' para conhecer nossas soluções personalizadas.',
    footerCopyright: '© 2026 Sign AI. Um produto Monarca Hub.',
    footerTerms: 'Termos',
    footerPrivacy: 'Privacidade',
    footerContact: 'Contato',
    modalTitlePro: 'Assinar Plano Pro',
    modalTitleBusiness: 'Assinar Plano Business',
    modalPixDesc: 'Faça um PIX com o valor para',
    modalCopyKey: 'Copiar Chave PIX',
    modalCopied: 'Copiado!',
    modalWhatsappDesc: 'Depois envie o comprovante para o nosso WhatsApp para liberação imediata:',
    modalWhatsappBtn: 'Enviar Comprovante no WhatsApp',
    modalFooterNotePro: 'Assim que o pagamento for reconhecido no sistema, atualize sua página e sua assinatura Pro será reconhecida em seu painel.',
    modalFooterNoteBusiness: 'Assim que o pagamento for reconhecido no sistema, atualize sua página e sua assinatura Business será reconhecida em seu painel.',
    recommendedBadge: 'RECOMENDADO',
    planFreeName: 'Grátis',
    planFreePrice: 'R$ 0/mês',
    planFreeDesc: 'Para conhecer a plataforma.',
    planProName: 'Pro',
    planProPrice: 'R$ 29/mês',
    planProDesc: 'Para profissionais autônomos.',
    planBusinessName: 'Business',
    planBusinessPrice: 'R$ 129/mês',
    planBusinessDesc: 'Para pequenas e médias empresas.',
    planEnterpriseName: 'Enterprise',
    planEnterprisePrice: 'R$ 299/mês',
    planEnterpriseDesc: 'Para empresas com alta demanda.',
    startNow: 'Começar agora',
    subscribePro: 'Assinar Pro',
    subscribeBusiness: 'Assinar Business',
    talkToSales: 'Falar com vendas',
    planFeatures: {
      free: [
        '3 documentos por mês',
        'Assinatura básica',
        'Analista de contratos',
        'Suporte via e-mail'
      ],
      pro: [
        '30 documentos por mês',
        'Múltiplas assinaturas por documento',
        'Criador de contratos com IA',
        'Branding personalizado'
      ],
      business: [
        'Todos os recursos do plano Pro',
        '150 documentos por mês',
        'Múltiplos usuários',
        'Suporte prioritário'
      ],
      enterprise: [
        'Todos os recursos do plano Business',
        '500 documentos por mês',
        'API de integração',
        'Atendimento personalizado'
      ]
    }
  },
  USD: {
    heroTag: 'Less bureaucracy. More business.',
    heroTitle1: 'Your contracts signed.',
    heroTitle2: 'Your business in motion.',
    heroSubtitle: 'Simplify enrollments, contracts, terms, and authorizations with electronic signatures and artificial intelligence. All in one place, paperless and hassle-free.',
    heroIndicators: ['Simple', 'Digital', 'Intelligent'],
    ctaStart: 'Create free account',
    ctaPricing: 'View plans',
    login: 'Login',
    startFree: 'Start Free',
    differentialsTitle: 'A better experience for you and your clients.',
    differentialsSubtitle: 'Technology that simplifies processes and strengthens your brand.',
    differentials: [
      {
        title: 'Your client signs from their phone',
        desc: 'Share the signature link via WhatsApp and make document formalization effortless wherever your client is.'
      },
      {
        title: 'Legally valid signatures',
        desc: 'Formalize your documents electronically in compliance with applicable electronic signature requirements.'
      },
      {
        title: 'Your brand. Your own domain.',
        desc: 'Deliver a tailored experience with your logo, visual identity, and web address. Our technology, your brand.'
      },
      {
        title: 'Less paper. More productivity.',
        desc: 'Cut down on printing, commuting, and administrative tasks. Keep all your documents organized in a digital workspace.'
      }
    ],
    featuresTitle: 'Power your management with AI',
    featuresSubtitle: 'Smart features to simplify documents, signatures, and administrative processes.',
    feature1Title: 'AI Contract Analyst',
    feature1Desc: 'Our AI summarizes your documents and clarifies positive and attention points automatically.',
    feature2Title: 'AI Contract Creator',
    feature2Desc: 'Generate complete drafts in seconds just by describing what you need.',
    feature3Title: 'Custom Branding',
    feature3Desc: 'Insert your logo and visual identity in documents, emails, and signature pages.',
    segmentsTitle: 'For businesses that deal with people.',
    segmentsSubtitle: 'Different industries. The same need to simplify processes.',
    segments: [
      {
        title: 'Gyms and studios',
        desc: 'Enrollments, plans, and membership agreements.'
      },
      {
        title: 'Clinics and practices',
        desc: 'Authorizations and consent forms.'
      },
      {
        title: 'Schools and courses',
        desc: 'Enrollments and educational contracts.'
      },
      {
        title: 'Real estate agencies',
        desc: 'Contracts, proposals, and authorizations.'
      },
      {
        title: 'Service providers',
        desc: 'Proposals and service agreements.'
      },
      {
        title: 'Companies and teams',
        desc: 'Internal documents and commercial agreements.'
      }
    ],
    pricingTitle: 'Plans that grow with your business.',
    pricingSubtitle: 'Start for free and evolve as your needs grow.',
    pricingCustomNotePrefix: 'Need a higher volume of documents? ',
    pricingCustomNoteLink: 'Get in touch',
    pricingCustomNoteSuffix: ' to learn about our custom solutions.',
    footerCopyright: '© 2026 Sign AI. A Monarca Hub product.',
    footerTerms: 'Terms',
    footerPrivacy: 'Privacy',
    footerContact: 'Contact',
    modalTitlePro: 'Subscribe to Pro Plan',
    modalTitleBusiness: 'Subscribe to Business Plan',
    modalPixDesc: 'Make a PIX payment (or international transfer) to',
    modalCopyKey: 'Copy Payment Key',
    modalCopied: 'Copied!',
    modalWhatsappDesc: 'Then send the receipt to our WhatsApp for immediate activation:',
    modalWhatsappBtn: 'Send Receipt via WhatsApp',
    modalFooterNotePro: 'Once the payment is recognized in the system, refresh your page and your Pro subscription will be active in your dashboard.',
    modalFooterNoteBusiness: 'Once the payment is recognized in the system, refresh your page and your Business subscription will be active in your dashboard.',
    recommendedBadge: 'RECOMMENDED',
    planFreeName: 'Free',
    planFreePrice: '$0/mo',
    planFreeDesc: 'To get to know the platform.',
    planProName: 'Pro',
    planProPrice: '$9/mo',
    planProDesc: 'For independent professionals.',
    planBusinessName: 'Business',
    planBusinessPrice: '$29/mo',
    planBusinessDesc: 'For small and medium businesses.',
    planEnterpriseName: 'Enterprise',
    planEnterprisePrice: '$59/mo',
    planEnterpriseDesc: 'For high-demand companies.',
    startNow: 'Start now',
    subscribePro: 'Subscribe Pro',
    subscribeBusiness: 'Subscribe Business',
    talkToSales: 'Talk to sales',
    planFeatures: {
      free: [
        '3 documents per month',
        'Basic signature',
        'AI contract analyst',
        'Email support'
      ],
      pro: [
        '30 documents per month',
        'Multiple signatures per document',
        'AI contract creator',
        'Custom branding'
      ],
      business: [
        'All Pro plan features',
        '150 documents per month',
        'Multiple users',
        'Priority support'
      ],
      enterprise: [
        'All Business plan features',
        '500 documents per month',
        'API integration',
        'Dedicated support'
      ]
    }
  },
  EUR: {
    heroTag: 'Menos burocracia. Más negocios.',
    heroTitle1: 'Sus contratos firmados.',
    heroTitle2: 'Su negocio en movimiento.',
    heroSubtitle: 'Simplifique matrículas, contratos, términos y autorizaciones con firmas electrónicas e inteligencia artificial. Todo en un solo lugar, sin papel y sin complicaciones.',
    heroIndicators: ['Simple', 'Digital', 'Inteligente'],
    ctaStart: 'Crear cuenta gratis',
    ctaPricing: 'Ver planes',
    login: 'Entrar',
    startFree: 'Empezar Gratis',
    differentialsTitle: 'Una mejor experiencia para usted y sus clientes.',
    differentialsSubtitle: 'Tecnología que simplifica procesos y fortalece su marca.',
    differentials: [
      {
        title: 'Su cliente firma desde el móvil',
        desc: 'Comparta el enlace de firma por WhatsApp y facilite la formalización de documentos desde cualquier lugar.'
      },
      {
        title: 'Firmas con validez jurídica',
        desc: 'Formalice sus documentos electrónicamente cumpliendo con los requisitos legales vigentes.'
      },
      {
        title: 'Su marca. Su propio dominio.',
        desc: 'Ofrezca una experiencia personalizada con su logotipo, identidad visual y dirección web. Nuestra tecnología, su marca.'
      },
      {
        title: 'Menos papel. Más productividad.',
        desc: 'Reduzca impresiones, desplazamientos y tareas administrativas. Organice sus documentos en un entorno digital.'
      }
    ],
    featuresTitle: 'Potencie su gestión con IA',
    featuresSubtitle: 'Recursos inteligentes para simplificar documentos, firmas y procesos administrativos.',
    feature1Title: 'Analista de Contratos IA',
    feature1Desc: 'Nuestra IA resume sus documentos y aclara puntos positivos e importantes automáticamente.',
    feature2Title: 'Creador de Contratos IA',
    feature2Desc: 'Genere borradores completos en segundos con solo describir lo que necesita.',
    feature3Title: 'Branding Personalizado',
    feature3Desc: 'Inserte su logo e identidad visual en documentos, correos electrónicos y páginas de firma.',
    segmentsTitle: 'Para negocios que tratan con personas.',
    segmentsSubtitle: 'Diferentes sectores. La misma necesidad de simplificar procesos.',
    segments: [
      {
        title: 'Gimnasios y estudios',
        desc: 'Matrículas, planes y términos de adhesión.'
      },
      {
        title: 'Clínicas y consultorios',
        desc: 'Autorizaciones y términos de consentimiento.'
      },
      {
        title: 'Escuelas y cursos',
        desc: 'Matrículas y contratos educativos.'
      },
      {
        title: 'Inmobiliarias',
        desc: 'Contratos, propuestas y autorizaciones.'
      },
      {
        title: 'Proveedores de servicios',
        desc: 'Propuestas y contratos de prestación de servicios.'
      },
      {
        title: 'Empresas y equipos',
        desc: 'Documentos internos y acuerdos comerciales.'
      }
    ],
    pricingTitle: 'Planes que acompañan el crecimiento de su negocio.',
    pricingSubtitle: 'Comience gratis y evolucione según sus necesidades.',
    pricingCustomNotePrefix: '¿Necesita un mayor volumen de documentos? ',
    pricingCustomNoteLink: 'Contáctenos',
    pricingCustomNoteSuffix: ' para conocer nuestras soluciones personalizadas.',
    footerCopyright: '© 2026 Sign AI. Un producto de Monarca Hub.',
    footerTerms: 'Términos',
    footerPrivacy: 'Privacidad',
    footerContact: 'Contacto',
    modalTitlePro: 'Suscribirse al Plan Pro',
    modalTitleBusiness: 'Suscribirse al Plan Business',
    modalPixDesc: 'Realice un pago PIX (o transferencia internacional) a',
    modalCopyKey: 'Copiar clave de pago',
    modalCopied: '¡Copiado!',
    modalWhatsappDesc: 'Luego envíe el comprobante a nuestro WhatsApp para la activación inmediata:',
    modalWhatsappBtn: 'Enviar comprobante por WhatsApp',
    modalFooterNotePro: 'Una vez que se reconozca el pago en el sistema, actualice su página y su suscripción Pro se activará en su panel.',
    modalFooterNoteBusiness: 'Una vez que se reconozca el pago en el sistema, actualice su página y su suscripción Business se activará en su panel.',
    recommendedBadge: 'RECOMENDADO',
    planFreeName: 'Gratis',
    planFreePrice: '€0/mes',
    planFreeDesc: 'Para conocer la plataforma.',
    planProName: 'Pro',
    planProPrice: '€9/mes',
    planProDesc: 'Para profesionales autónomos.',
    planBusinessName: 'Business',
    planBusinessPrice: '€29/mes',
    planBusinessDesc: 'Para pequeñas y medianas empresas.',
    planEnterpriseName: 'Enterprise',
    planEnterprisePrice: '€59/mes',
    planEnterpriseDesc: 'Para empresas con alta demanda.',
    startNow: 'Empezar ahora',
    subscribePro: 'Suscribirse a Pro',
    subscribeBusiness: 'Suscribirse a Business',
    talkToSales: 'Hablar con ventas',
    planFeatures: {
      free: [
        '3 documentos al mes',
        'Firma básica',
        'Analista de contratos',
        'Soporte por correo electrónico'
      ],
      pro: [
        '30 documentos al mes',
        'Múltiples firmas por documento',
        'Creador de contratos con IA',
        'Branding personalizado'
      ],
      business: [
        'Todas las funciones del plan Pro',
        '150 documentos al mes',
        'Múltiples usuarios',
        'Soporte prioritario'
      ],
      enterprise: [
        'Todas las funciones del plan Business',
        '500 documentos al mes',
        'API de integración',
        'Atención personalizada'
      ]
    }
  }
};

const segmentIcons = [
  Dumbbell,
  Stethoscope,
  GraduationCap,
  Building2,
  Briefcase,
  Users
];

const differentialIcons = [
  MessageCircle,
  Scale,
  Globe,
  Leaf
];

const FlagButtons = ({ currency, setCurrency }: { currency: Currency, setCurrency: (c: Currency) => void }) => (
  <>
    <button 
      onClick={() => setCurrency('BRL')}
      className={`transition-opacity ${currency === 'BRL' ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
      title="Português / BRL"
    >
      <img src="https://flagcdn.com/w40/br.png" alt="Brasil" className="w-5 h-auto rounded-sm shadow-sm" referrerPolicy="no-referrer" />
    </button>
    <button 
      onClick={() => setCurrency('USD')}
      className={`transition-opacity ${currency === 'USD' ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
      title="English / USD"
    >
      <img src="https://flagcdn.com/w40/us.png" alt="USA" className="w-5 h-auto rounded-sm shadow-sm" referrerPolicy="no-referrer" />
    </button>
    <button 
      onClick={() => setCurrency('USD')}
      className={`transition-opacity ${currency === 'USD' ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
      title="English / USD"
    >
      <img src="https://flagcdn.com/w40/gb.png" alt="UK" className="w-5 h-auto rounded-sm shadow-sm" referrerPolicy="no-referrer" />
    </button>
    <button 
      onClick={() => setCurrency('EUR')}
      className={`transition-opacity ${currency === 'EUR' ? 'opacity-100' : 'opacity-40 hover:opacity-70'}`}
      title="Español / EUR"
    >
      <img src="https://flagcdn.com/w40/es.png" alt="Espanha" className="w-5 h-auto rounded-sm shadow-sm" referrerPolicy="no-referrer" />
    </button>
  </>
);

export default function Landing({ profile }: LandingProps) {
  const [isPixModalOpen, setIsPixModalOpen] = useState(false);
  const [selectedModalPlan, setSelectedModalPlan] = useState<SelectedModalPlan>('pro');
  const [copied, setCopied] = useState(false);
  const [currency, setCurrency] = useState<Currency>('BRL');

  useEffect(() => {
    const lang = navigator.language.toLowerCase();
    if (lang.includes('pt')) {
      setCurrency('BRL');
    } else if (lang.includes('es')) {
      setCurrency('EUR');
    } else {
      setCurrency('USD');
    }
  }, []);

  useEffect(() => {
    const langMap = {
      BRL: 'pt-BR',
      USD: 'en-US',
      EUR: 'es-ES'
    };
    document.documentElement.lang = langMap[currency];
  }, [currency]);

  const handleCopyPix = () => {
    navigator.clipboard.writeText('pix@monarcahub.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const openPlanModal = (plan: SelectedModalPlan) => {
    setSelectedModalPlan(plan);
    setIsPixModalOpen(true);
  };

  const t = translations[currency];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between min-h-[4rem] sm:h-16 items-center py-2 sm:py-0">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8">
              <div className="flex items-center gap-4">
                <Link to="/" className="flex items-center">
                  <Logo size="md" />
                </Link>
                
                {/* Flags - Desktop: Right of logo */}
                <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-full border border-slate-100">
                  <FlagButtons currency={currency} setCurrency={setCurrency} />
                </div>
              </div>

              {/* Mobile Flags Container - Below logo */}
              <div className="flex sm:hidden items-center gap-2 px-2 py-1 bg-slate-50 rounded-full border border-slate-100 w-fit">
                <FlagButtons currency={currency} setCurrency={setCurrency} />
              </div>
            </div>
            <div className="flex items-center gap-4">
              {profile ? (
                <Link to="/dashboard" className="btn-primary py-2">Dashboard</Link>
              ) : (
                <>
                  <Link to="/auth" className="text-slate-600 font-medium hover:text-slate-900">
                    {t.login}
                  </Link>
                  <Link to="/auth" className="btn-primary py-2">
                    {t.startFree}
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="px-4 py-1.5 bg-slate-100 text-slate-600 rounded-full text-sm font-medium mb-6 inline-block">
              {t.heroTag}
            </span>
            <h1 className="text-4xl md:text-7xl font-display font-bold text-slate-900 mb-6 tracking-tight text-balance">
              {t.heroTitle1} <br />
              <span className="text-slate-500 italic">{t.heroTitle2}</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
              {t.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/auth" className="btn-primary text-lg px-8 py-4 flex items-center justify-center gap-2">
                {t.ctaStart} <ArrowRight className="w-5 h-5" />
              </Link>
              <a href="#pricing" className="btn-secondary text-lg px-8 py-4">
                {t.ctaPricing}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-sm text-slate-500 font-medium">
              {t.heroIndicators.map((indicator) => (
                <div key={indicator} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{indicator}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Commercial Differentials */}
      <section className="py-20 px-4 bg-[#070E1F] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 tracking-tight text-balance">
              {t.differentialsTitle}
            </h2>
            <p className="text-slate-300 max-w-2xl mx-auto text-base md:text-lg">
              {t.differentialsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {t.differentials.map((item, index) => {
              const Icon = differentialIcons[index] || Globe;
              return (
                <div
                  key={item.title}
                  className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0B152C] p-7 flex flex-col h-full transition-colors duration-200 hover:border-blue-500/40"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-blue-600/15 via-blue-500/5 to-transparent"
                  />
                  <div className="relative z-10 w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center mb-6 shrink-0">
                    <Icon className="w-5 h-5 text-blue-400" strokeWidth={1.75} />
                  </div>
                  <h3 className="relative z-10 text-lg font-display font-bold text-white mb-2.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="relative z-10 text-sm text-slate-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold mb-4">{t.featuresTitle}</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">{t.featuresSubtitle}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                <BrainCircuit className="text-blue-600 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{t.feature1Title}</h3>
              <p className="text-slate-600">{t.feature1Desc}</p>
            </div>
            <div className="card">
              <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-6">
                <Zap className="text-emerald-600 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{t.feature2Title}</h3>
              <p className="text-slate-600">{t.feature2Desc}</p>
            </div>
            <div className="card">
              <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mb-6">
                <Palette className="text-purple-600 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{t.feature3Title}</h3>
              <p className="text-slate-600">{t.feature3Desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Target Segments */}
      <section className="py-20 px-4 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4 text-balance">
              {t.segmentsTitle}
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              {t.segmentsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.segments.map((segment, index) => {
              const Icon = segmentIcons[index] || Briefcase;
              return (
                <div key={segment.title} className="card flex items-start gap-4">
                  <div className="w-11 h-11 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-slate-700" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">{segment.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{segment.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-balance">{t.pricingTitle}</h2>
            <p className="text-slate-600">{t.pricingSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Free */}
            <div className="card flex flex-col">
              <div className="mb-8">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">
                  {t.planFreeName}
                </h3>
                <div className="text-3xl xl:text-4xl font-bold mb-2 tabular-nums">{t.planFreePrice}</div>
                <p className="text-sm text-slate-500">
                  {t.planFreeDesc}
                </p>
              </div>
              <ul className="space-y-3.5 mb-8 flex-grow">
                {t.planFeatures.free.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-600">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/auth" className="btn-secondary w-full text-center whitespace-nowrap">{t.startNow}</Link>
            </div>

            {/* Pro */}
            <div className="card flex flex-col">
              <div className="mb-8">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">
                  {t.planProName}
                </h3>
                <div className="text-3xl xl:text-4xl font-bold mb-2 tabular-nums">{t.planProPrice}</div>
                <p className="text-sm text-slate-500">
                  {t.planProDesc}
                </p>
              </div>
              <ul className="space-y-3.5 mb-8 flex-grow">
                {t.planFeatures.pro.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-600">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => openPlanModal('pro')}
                className="btn-secondary w-full text-center whitespace-nowrap"
              >
                {t.subscribePro}
              </button>
            </div>

            {/* Business (Recommended) */}
            <div className="card flex flex-col border-slate-900 relative shadow-md">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-4 py-1 rounded-full text-xs font-bold tracking-wider whitespace-nowrap">
                {t.recommendedBadge}
              </div>
              <div className="mb-8">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">
                  {t.planBusinessName}
                </h3>
                <div className="text-3xl xl:text-4xl font-bold mb-2 tabular-nums">{t.planBusinessPrice}</div>
                <p className="text-sm text-slate-500">{t.planBusinessDesc}</p>
              </div>
              <ul className="space-y-3.5 mb-8 flex-grow">
                {t.planFeatures.business.map((item, idx) => (
                  <li key={item} className={`flex items-start gap-3 text-sm text-slate-600 ${idx === 0 ? 'font-bold text-slate-800' : ''}`}>
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => openPlanModal('business')}
                className="btn-primary w-full text-center whitespace-nowrap"
              >
                {t.subscribeBusiness}
              </button>
            </div>

            {/* Enterprise */}
            <div className="card flex flex-col">
              <div className="mb-8">
                <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">
                  {t.planEnterpriseName}
                </h3>
                <div className="text-3xl xl:text-4xl font-bold mb-2 tabular-nums">{t.planEnterprisePrice}</div>
                <p className="text-sm text-slate-500">{t.planEnterpriseDesc}</p>
              </div>
              <ul className="space-y-3.5 mb-8 flex-grow">
                {t.planFeatures.enterprise.map((item, idx) => (
                  <li key={item} className={`flex items-start gap-3 text-sm text-slate-600 ${idx === 0 ? 'font-bold text-slate-800' : ''}`}>
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a 
                href="https://wa.me/5555996804923" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-secondary w-full text-center flex items-center justify-center gap-2 whitespace-nowrap"
              >
                {t.talkToSales}
              </a>
            </div>
          </div>

          <p className="text-center text-sm text-slate-500 mt-10">
            {t.pricingCustomNotePrefix}
            <a
              href="https://wa.me/5555996804923"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-900 font-medium underline underline-offset-4 hover:text-slate-700"
            >
              {t.pricingCustomNoteLink}
            </a>
            {t.pricingCustomNoteSuffix}
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <Logo size="sm" />
          <p className="text-slate-500 text-sm">{t.footerCopyright}</p>
          <div className="flex gap-6 text-sm text-slate-600">
            <a href="https://www.monarcahub.com/privacy-policy/" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">{t.footerTerms}</a>
            <a href="https://www.monarcahub.com/privacy-policy/" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">{t.footerPrivacy}</a>
            <a href="https://wa.me/5555996804923" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">{t.footerContact}</a>
          </div>
        </div>
      </footer>

      {/* PIX Modal */}
      <AnimatePresence>
        {isPixModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" 
              onClick={() => setIsPixModalOpen(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white w-full max-w-md rounded-3xl shadow-2xl relative z-10 overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-xl font-bold text-slate-900">
                  {selectedModalPlan === 'business' ? t.modalTitleBusiness : t.modalTitlePro}
                </h3>
                <button onClick={() => setIsPixModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>
              <div className="p-8">
                <div className="bg-blue-50 p-6 rounded-2xl mb-6 border border-blue-100">
                  <p className="text-slate-700 text-sm leading-relaxed mb-4">
                    {t.modalPixDesc} <span className="font-bold text-slate-900">pix@monarcahub.com</span>
                  </p>
                  <button 
                    onClick={handleCopyPix}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-white border border-blue-200 rounded-xl text-blue-600 font-bold text-sm hover:bg-blue-50 transition-all active:scale-95"
                  >
                    {copied ? (
                      <><Check className="w-4 h-4" /> {t.modalCopied}</>
                    ) : (
                      <><Copy className="w-4 h-4" /> {t.modalCopyKey}</>
                    )}
                  </button>
                </div>

                <div className="space-y-6">
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {t.modalWhatsappDesc}
                  </p>
                  
                  <a 
                    href="https://wa.me/5555996804923" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20 active:scale-95"
                  >
                    {t.modalWhatsappBtn}
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <p className="text-[11px] text-slate-500 text-center leading-relaxed">
                      {selectedModalPlan === 'business' ? t.modalFooterNoteBusiness : t.modalFooterNotePro}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
