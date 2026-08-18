// ATENÇÃO: Os depoimentos abaixo são fictícios/mockados exclusivamente para fins da atividade acadêmica / prototipagem.

export default function Depoimentos() {
  const depoimentosList = [
    {
      nome: "Mariana Vasconcelos",
      cargo: "Arquiteta",
      texto: "No começo achei que era ficção científica. Agora não consigo voltar aos fones comuns. O som parece vir direto do ar.",
    },
    {
      nome: "Carlos Eduardo Mendes",
      cargo: "Ciclista urbano",
      texto: "Pedalar escutando podcast sem deixar de ouvir os carros ao redor é um nível de liberdade que eu nem sabia que existia.",
    },
    {
      nome: "Juliana Ribeiro",
      cargo: "Desenvolvedora",
      texto: "Zero pressão nos ouvidos. Posso passar o dia inteiro trabalhando sem aquela dor de cabeça típica de fones intra-auriculares.",
    },
    {
      nome: "Dr. Roberto Sampaio",
      cargo: "Otorrinolaringologista",
      texto: "A condução óssea sem obstrução do canal auditivo representa um alívio enorme para a saúde dos ouvidos a longo prazo.",
    },
  ];

  return (
    <section id="depoimentos" className="py-28 px-6 sm:px-12 bg-[var(--color-bg-alt)]">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-20">
          <span className="text-xs font-mono text-[var(--color-accent)] tracking-widest uppercase block mb-3">
            // Relatos reais
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-[family-name:var(--font-heading)] text-[var(--color-text)] tracking-tight">
            Quem usa, descreve assim
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {depoimentosList.map((dep, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-[var(--color-bg)] border border-[var(--color-aura)]/30 shadow-sm flex flex-col justify-between"
            >
              <p className="text-[var(--color-text-secondary)] text-base italic mb-8 leading-relaxed font-light">
                &ldquo;{dep.texto}&rdquo;
              </p>
              <div>
                <div className="font-bold text-[var(--color-text)] font-[family-name:var(--font-heading)]">
                  {dep.nome}
                </div>
                <div className="text-xs font-mono text-[var(--color-text-secondary)] mt-1">
                  {dep.cargo}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
