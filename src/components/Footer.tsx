import React from 'react';

export default function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-slate-200 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} Desenvolvido por <span className="font-bold text-slate-900">MonarcaHub</span>. Todos os direitos reservados.
        </p>
        <a 
          href="https://www.monarcahub.com/privacy-policy/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-sm text-slate-500 hover:text-slate-900 transition-colors"
        >
          Políticas de Privacidade
        </a>
      </div>
    </footer>
  );
}
