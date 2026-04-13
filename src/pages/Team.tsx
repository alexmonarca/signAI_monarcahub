import React from 'react';
import { 
  Users, 
  ShieldCheck, 
  Zap, 
  BarChart3, 
  Lock, 
  CheckCircle2,
  ArrowRight,
  UserPlus,
  Building2,
  MessageSquare
} from 'lucide-react';
import { motion } from 'motion/react';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import { UserProfile } from '../types';
import { Link } from 'react-router-dom';

interface TeamProps {
  profile: UserProfile | null;
}

export default function Team({ profile }: TeamProps) {
  const isBusiness = profile?.plan === 'business';

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar profile={profile} />

      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-widest">
              <Users className="w-4 h-4" /> Gestão de Equipe
            </div>
            <h1 className="text-4xl font-display font-bold text-slate-900">Colabore com seu time em tempo real</h1>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">
              Centralize a gestão de documentos da sua empresa e dê superpoderes de assinatura para toda a sua equipe.
            </p>
          </div>

          {!isBusiness ? (
            <div className="space-y-12">
              {/* Business Teaser */}
              <div className="bg-slate-900 rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl shadow-slate-900/20">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full -mr-32 -mt-32" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 blur-[100px] rounded-full -ml-32 -mb-32" />
                
                <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                  <div className="space-y-8">
                    <div className="space-y-4">
                      <h2 className="text-3xl font-bold">Plano Business</h2>
                      <p className="text-slate-400 leading-relaxed">
                        Desbloqueie recursos avançados de colaboração e segurança para empresas que precisam de escala e controle total.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <FeatureItem text="Membros de equipe ilimitados" />
                      <FeatureItem text="Fluxos de aprovação multi-nível" />
                      <FeatureItem text="Branding personalizado (White Label)" />
                      <FeatureItem text="Suporte prioritário 24/7" />
                    </div>

                    <Link 
                      to="/pricing"
                      className="inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-900 rounded-2xl font-bold hover:bg-slate-100 transition-all group"
                    >
                      Fazer Upgrade Agora <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <BenefitCard 
                      icon={<ShieldCheck className="w-6 h-6 text-blue-400" />}
                      title="Segurança"
                      desc="Controle de permissões por usuário."
                    />
                    <BenefitCard 
                      icon={<Zap className="w-6 h-6 text-amber-400" />}
                      title="Velocidade"
                      desc="Assinaturas em massa para o time."
                    />
                    <BenefitCard 
                      icon={<BarChart3 className="w-6 h-6 text-purple-400" />}
                      title="Relatórios"
                      desc="Analytics avançado da equipe."
                    />
                    <BenefitCard 
                      icon={<Building2 className="w-6 h-6 text-emerald-400" />}
                      title="Organização"
                      desc="Pastas compartilhadas por setor."
                    />
                  </div>
                </div>
              </div>

              {/* Pricing Comparison Teaser */}
              <div className="grid md:grid-cols-3 gap-8">
                <ComparisonCard 
                  title="Colaboração"
                  desc="Adicione membros, defina administradores e visualize quem assinou o quê em tempo real."
                />
                <ComparisonCard 
                  title="Auditoria"
                  desc="Logs detalhados de todas as ações realizadas por qualquer membro da sua equipe."
                />
                <ComparisonCard 
                  title="Integração"
                  desc="Conecte o SignAI ao seu ERP ou CRM via API exclusiva para o plano Business."
                />
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-6">
              <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center mx-auto">
                <UserPlus className="w-10 h-10 text-emerald-500" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-slate-900">Gerenciar Membros</h2>
                <p className="text-slate-500">Você já tem acesso ao plano Business. Comece a convidar seu time!</p>
              </div>
              <button className="btn-primary px-8 py-3">Convidar Membro</button>
            </div>
          )}
        </div>
        <Footer />
      </main>
    </div>
  );
}

function FeatureItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-5 h-5 bg-blue-500/20 rounded-full flex items-center justify-center shrink-0">
        <CheckCircle2 className="w-3 h-3 text-blue-400" />
      </div>
      <span className="text-sm text-slate-300">{text}</span>
    </div>
  );
}

function BenefitCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-sm">
      <div className="mb-4">{icon}</div>
      <h4 className="font-bold text-white mb-1">{title}</h4>
      <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
    </div>
  );
}

function ComparisonCard({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-4">
      <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center">
        <Lock className="w-6 h-6 text-slate-400" />
      </div>
      <h3 className="font-bold text-slate-900">{title}</h3>
      <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
    </div>
  );
}
