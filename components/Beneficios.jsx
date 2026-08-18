export default function Beneficios() {
  const beneficiosList = [
    {
      title: "Invisibilidade total",
      desc: "Nenhum objeto estranho dentro do seu canal auditivo. Ninguém percebe que você está ouvindo música ou em uma ligação.",
      span: "lg:col-span-7",
    },
    {
      title: "Ouvidos livres para a vida",
      desc: "Ouça suas playlists sem perder o barulho da chuva, o trânsito da rua ou a voz de quem está ao seu lado.",
      span: "lg:col-span-5",
    },
    {
      title: "Zero atrito físico",
      desc: "Use óculos de grau, capacetes de ciclismo, bonés ou máscaras sem sentir nenhum ponto de pressão incômoda.",
      span: "lg:col-span-5",
    },
    {
      title: "Ressonância da mandíbula",
      desc: "O microfone capta sua voz pelas vibrações ósseas. Chamadas cristalinas mesmo em ambientes barulhentos.",
      span: "lg:col-span-7",
    },
    {
      title: "Resistência IP68 real",
      desc: "Suor de treinos intensos, chuva forte ou mergulhos superficiais: o Aura foi feito para acompanhar sua rotina sem drama.",
      span: "lg:col-span-6",
    },
    {
      title: "Bateria para dias inteiros",
      desc: "Até 68 horas de autonomia combinada com o Hub de carregamento cinético e solar.",
      span: "lg:col-span-6",
    },
  ];

  const specs = [
    { label: "Autonomia do Hub", value: "Até 68 horas" },
    { label: "Energia", value: "Carregamento cinético e solar" },
    { label: "Proteção contra água", value: "IP68 (submersível)" },
    { label: "Processamento de áudio", value: "IA com ajuste de graves em tempo real" },
  ];

  return (
    <section id="beneficios" className="py-28 px-6 sm:px-12 bg-[var(--color-bg)]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-20">
          <div className="lg:col-span-8">
            <span className="text-xs font-mono text-[var(--color-accent)] tracking-widest uppercase block mb-3">
              // Próximo padrão auditivo
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold font-[family-name:var(--font-heading)] text-[var(--color-text)] tracking-tight">
              Projetado para desaparecer. <br />
              Feito para durar.
            </h2>
          </div>
          <div className="lg:col-span-4 text-[var(--color-text-secondary)] font-light text-base leading-relaxed">
            Eliminamos tudo o que incomoda nos fones tradicionais para que você volte a se conectar com o som de forma natural.
          </div>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-20">
          {beneficiosList.map((item, idx) => (
            <div
              key={idx}
              className={`${item.span} p-8 sm:p-10 rounded-3xl bg-[var(--color-bg-alt)] border border-[var(--color-aura)]/30 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 hover:border-[var(--color-cta)]/50 shadow-sm`}
            >
              <div>
                <span className="text-xs font-mono text-[var(--color-accent)] block mb-4">
                  0{idx + 1}
                </span>
                <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-[var(--color-text)] mb-3">
                  {item.title}
                </h3>
                <p className="text-[var(--color-text-secondary)] text-base leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Technical specs compact table */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[var(--color-bg-alt)] border border-[var(--color-aura)]/40 shadow-lg max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-[var(--color-text)] mb-6 text-center">
            Especificações Técnicas
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {specs.map((spec, i) => (
              <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-[var(--color-bg)] border border-[var(--color-aura)]/20">
                <div className="w-2 h-2 rounded-full bg-[var(--color-cta)] mt-2 glow-sm flex-shrink-0" />
                <div>
                  <div className="text-sm font-bold text-[var(--color-text)]">{spec.label}</div>
                  <div className="text-sm text-[var(--color-text-secondary)] mt-0.5 font-light">{spec.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
