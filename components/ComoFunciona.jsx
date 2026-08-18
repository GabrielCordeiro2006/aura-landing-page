export default function ComoFunciona() {
  return (
    <section id="como-funciona" className="py-28 px-6 sm:px-12 bg-[var(--color-bg-alt)]">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-20">
          <span className="text-xs font-mono text-[var(--color-accent)] tracking-widest uppercase block mb-3">
            // Arquitetura acústica
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-[family-name:var(--font-heading)] text-[var(--color-text)] tracking-tight mb-4">
            Como o som chega até você
          </h2>
          <p className="text-[var(--color-text-secondary)] text-lg font-light leading-relaxed">
            Esqueça alto-falantes empurrando ar no seu canal auditivo. O Aura divide a engenharia em duas partes essenciais.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="p-10 rounded-3xl bg-[var(--color-bg)] border border-[var(--color-aura)]/30 shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-[var(--color-accent)] block mb-4">PASSO 01</span>
              <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-[var(--color-text)] mb-4">
                O Micro-Transdutor
              </h3>
              <p className="text-[var(--color-text-secondary)] text-base leading-relaxed font-light">
                Um ponto de contato imperceptível. Escolha entre o adesivo dérmico ultraleve posicionado atrás da orelha ou a fixação dental semipermanente feita por dentistas parceiros.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="p-10 rounded-3xl bg-[var(--color-bg)] border border-[var(--color-aura)]/30 shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-[var(--color-accent)] block mb-4">PASSO 02</span>
              <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-[var(--color-text)] mb-4">
                O Hub de Processamento
              </h3>
              <p className="text-[var(--color-text-secondary)] text-base leading-relaxed font-light">
                Em formato de anel, pingente ou pulseira. Ele recebe o sinal do seu celular via Bluetooth e transmite energia e áudio via ondas UWB de curto alcance. Sem bateria no transdutor colado ao corpo.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="p-10 rounded-3xl bg-[var(--color-bg)] border border-[var(--color-aura)]/30 shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-[var(--color-accent)] block mb-4">PASSO 03</span>
              <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-[var(--color-text)] mb-4">
                Audição Situacional
              </h3>
              <p className="text-[var(--color-text-secondary)] text-base leading-relaxed font-light">
                Como os ouvidos ficam totalmente abertos, o som parece brotar direto da sua mente. Você ouve sua música favorita e o mundo exterior coexistindo em perfeita harmonia.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
