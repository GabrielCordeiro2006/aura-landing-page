"use client";

import { useState, createContext, useContext, ReactNode } from "react";

interface WaitlistContextType {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const WaitlistContext = createContext<WaitlistContextType>({
  isOpen: false,
  openModal: () => {},
  closeModal: () => {},
});

export function WaitlistProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const openModal = () => {
    setIsOpen(true);
    setSubmitted(false);
    setNome("");
    setEmail("");
    setError("");
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim() || !email.trim()) {
      setError("Por favor, preencha todos os campos.");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      setError("Por favor, insira um e-mail válido.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <WaitlistContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-lg p-8 rounded-3xl bg-[var(--color-bg)] border border-[var(--color-aura)]/40 shadow-2xl">
            <button
              onClick={closeModal}
              className="absolute top-6 right-6 text-[var(--color-text-secondary)] hover:text-[var(--color-text)] transition-colors cursor-pointer"
              aria-label="Fechar"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-[var(--color-cta)]/20 text-[var(--color-cta)] flex items-center justify-center mx-auto mb-6 glow-sm">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-[var(--color-text)] mb-3">
                  Você entrou na lista de espera do Aura!
                </h3>
                <p className="text-[var(--color-text-secondary)] mb-8">
                  Obrigado, <span className="font-semibold text-[var(--color-text)]">{nome}</span>! Entraremos em contato em <span className="font-semibold text-[var(--color-text)]">{email}</span> com novidades exclusivas da pré-venda.
                </p>
                <button
                  onClick={closeModal}
                  className="px-8 py-3 rounded-full bg-[var(--color-cta)] text-[var(--color-text)] font-bold glow cursor-pointer"
                >
                  Concluir
                </button>
              </div>
            ) : (
              <div>
                <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-[var(--color-text)] mb-2">
                  Entrar na Lista de Espera
                </h3>
                <p className="text-[var(--color-text-secondary)] text-sm mb-6">
                  Garanta seu acesso antecipado ao futuro da audição com condições especiais.
                </p>

                {error && (
                  <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-600 text-sm">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[var(--color-text-secondary)] mb-2">
                      Nome completo
                    </label>
                    <input
                      type="text"
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      placeholder="Seu nome"
                      className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg-alt)] border border-[var(--color-aura)]/30 focus:outline-none focus:border-[var(--color-cta)] text-[var(--color-text)] text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[var(--color-text-secondary)] mb-2">
                      E-mail
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seu.email@exemplo.com"
                      className="w-full px-4 py-3 rounded-xl bg-[var(--color-bg-alt)] border border-[var(--color-aura)]/30 focus:outline-none focus:border-[var(--color-cta)] text-[var(--color-text)] text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-[var(--color-cta)] text-[var(--color-text)] font-bold text-base glow mt-2 transition-transform hover:scale-[1.02] cursor-pointer"
                  >
                    Confirmar Inscrição
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </WaitlistContext.Provider>
  );
}

export function useWaitlist() {
  return useContext(WaitlistContext);
}
