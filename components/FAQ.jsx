"use client";

import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      pergunta: "Dói para aplicar o Aura?",
      resposta: "De jeito nenhum. Para a versão adesiva, a aplicação é indolor e feita diretamente na pele atrás da orelha. Para a versão dental, o procedimento é semipermanente, rápido, totalmente indolor e realizado por dentistas parceiros treinados.",
    },
    {
      pergunta: "Posso tomar banho ou nadar com o Aura?",
      resposta: "Sim! O Aura possui certificação IP68 de resistência à água, permitindo que você tome banho, pratique esportes intensos sob chuva ou até faça natação sem preocupações.",
    },
    {
      pergunta: "Preciso trocar a bateria?",
      resposta: "Não no transdutor colado ao corpo! O componente transdutor recebe energia e áudio sem fio de curto alcance (UWB) diretamente do seu Hub. O Hub (anel ou pingente) possui autonomia de até 68 horas e recarregamento cinético/solar integrado.",
    },
    {
      pergunta: "O Aura funciona com qualquer celular?",
      resposta: "Sim, o Aura é compatível com qualquer smartphone via Bluetooth 5.3, funcionando perfeitamente com iOS, Android, macOS e Windows.",
    },
    {
      pergunta: "Outras pessoas conseguem perceber que estou usando?",
      resposta: "Não. O design do Aura foi concebido para ser 100% invisível e discreto, sem fones dentro do canal auditivo e sem hastes visíveis na cabeça.",
    },
  ];

  return (
    <section id="faq" className="py-24 px-6 sm:px-8 bg-[var(--color-bg-alt)]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--color-bg)] border border-[var(--color-aura)]/40 text-xs font-medium text-[var(--color-text)] mb-4">
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)]" />
            Dúvidas Frequentes
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-heading)] text-[var(--color-text)] mb-4">
            Perguntas Frequentes
          </h2>
          <p className="text-[var(--color-text-secondary)] text-base sm:text-lg">
            Tudo o que você precisa saber sobre a tecnologia e o funcionamento do Aura.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-[var(--color-bg)] border border-[var(--color-aura)]/30 overflow-hidden transition-all duration-300 shadow-sm"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                >
                  <span className="font-bold text-lg font-[family-name:var(--font-heading)] text-[var(--color-text)]">
                    {faq.pergunta}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[var(--color-bg-alt)] flex items-center justify-center text-[var(--color-accent)] flex-shrink-0 transition-transform duration-300">
                    <svg
                      className={`w-5 h-5 transform transition-transform duration-300 ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>

                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? "max-h-96 opacity-100 pb-6 px-6" : "max-h-0 opacity-0 px-6"
                  }`}
                >
                  <p className="text-[var(--color-text-secondary)] text-base leading-relaxed border-t border-[var(--color-aura)]/20 pt-4">
                    {faq.resposta}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
