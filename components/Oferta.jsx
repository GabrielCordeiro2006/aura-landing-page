// ATENÇÃO: Os planos e preços abaixo são fictícios/mockados exclusivamente para fins da atividade acadêmica / prototipagem.
"use client";

import { useWaitlist } from "@/components/WaitlistModal";

export default function Oferta() {
  const { openModal } = useWaitlist();

  const planos = [
    {
      nome: "Aura Adesivo",
      preco: "R$ 499",
      periodo: "à vista ou 12x de R$ 49,90",
      descricao: "Ideal para experimentar a condução óssea invisível com adesivos dérmicos descartáveis.",
      beneficios: [
        "2 Pares de Micro-Transdutores Adesivos",
        "Hub Standard (Bluetooth 5.3)",
        "Resistência à água IP68",
        "Autonomia de 36h no Hub",
        "Garantia de 1 ano",
      ],
      destacado: false,
      ctaText: "Escolher Adesivo",
    },
    {
      nome: "Aura + Hub Premium",
      preco: "R$ 899",
      periodo: "à vista ou 12x de R$ 89,90",
      descricao: "O kit completo mais popular, combinando adesivos de alta performance e Hub Smartwatch com energia UWB.",
      beneficios: [
        "4 Pares de Micro-Transdutores Adesivos",
        "Hub Premium em Aço Inox (Smartwatch/Anel)",
        "Recarregamento Cinético e Solar",
        "Autonomia de 68h no Hub",
        "IA com ajuste de graves em tempo real",
        "Garantia estendida de 2 anos",
      ],
      destacado: true,
      ctaText: "Garantir Mais Popular",
    },
    {
      nome: "Aura Dental",
      preco: "R$ 1.499",
      periodo: "à vista ou 12x de R$ 149,90",
      descricao: "A solução definitiva e semipermanente aplicada por dentista parceiro para fixação indolor.",
      beneficios: [
        "Transdutor Dental Semipermanente (Kit Dentista)",
        "Hub Premium Inox + Pingente Exclusivo",
        "Voucher Consulta com Dentista Parceiro",
        "Autonomia ilimitada com UWB",
        "IA com ajuste de graves em tempo real",
        "Suporte VIP prioritário 24/7",
      ],
      destacado: false,
      ctaText: "Escolher Dental",
    },
  ];

  return (
    <section id="oferta" className="py-24 px-6 sm:px-8 bg-[var(--color-bg)]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--color-bg-alt)] border border-[var(--color-aura)]/40 text-xs font-medium text-[var(--color-text)] mb-4">
            <span className="w-2 h-2 rounded-full bg-[var(--color-cta)] glow-sm" />
            Pré-Venda Exclusiva
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-heading)] text-[var(--color-text)] mb-4">
            Escolha o Seu Plano Aura
          </h2>
          <p className="text-[var(--color-text-secondary)] text-base sm:text-lg">
            Garanta condições especiais de lançamento com frete prioritário para as primeiras unidades.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {planos.map((plano, idx) => (
            <div
              key={idx}
              className={`relative p-8 rounded-3xl flex flex-col justify-between transition-all duration-300 ${
                plano.destacado
                  ? "bg-[var(--color-bg-alt)] border-2 border-[var(--color-aura)] glow shadow-xl lg:-translate-y-2"
                  : "bg-[var(--color-bg-alt)] border border-[var(--color-aura)]/30 shadow-sm hover:border-[var(--color-aura)]/60"
              }`}
            >
              {plano.destacado && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full bg-[var(--color-cta)] text-[var(--color-text)] text-xs font-bold uppercase tracking-wider glow-sm">
                  Mais Popular
                </div>
              )}

              <div>
                <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-[var(--color-text)] mb-2">
                  {plano.nome}
                </h3>
                <p className="text-[var(--color-text-secondary)] text-sm mb-6 min-h-[40px]">
                  {plano.descricao}
                </p>

                <div className="mb-6">
                  <span className="text-4xl font-bold font-[family-name:var(--font-heading)] text-[var(--color-text)]">
                    {plano.preco}
                  </span>
                  <div className="text-xs text-[var(--color-text-secondary)] mt-1">
                    {plano.periodo}
                  </div>
                </div>

                <div className="border-t border-[var(--color-aura)]/20 pt-6 mb-8">
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-secondary)] mb-4">
                    O que está incluso:
                  </div>
                  <ul className="space-y-3">
                    {plano.beneficios.map((b, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-[var(--color-text)]">
                        <svg className="w-5 h-5 text-[var(--color-cta)] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                onClick={openModal}
                className={`w-full py-4 rounded-full font-bold text-center transition-transform hover:scale-105 cursor-pointer block ${
                  plano.destacado
                    ? "bg-[var(--color-cta)] text-[var(--color-text)] glow"
                    : "bg-[var(--color-bg)] border border-[var(--color-aura)]/40 text-[var(--color-text)] hover:bg-[var(--color-aura)]/20"
                }`}
              >
                {plano.ctaText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
