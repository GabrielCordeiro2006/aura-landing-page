export default function Footer() {
  return (
    <footer className="bg-[var(--color-bg-alt)] border-t border-[var(--color-bg-alt)] py-12 px-6 sm:px-8 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div>
          <div className="text-xl font-bold font-[family-name:var(--font-heading)] text-[var(--color-text)] flex items-center justify-center md:justify-start gap-2">
            AURA
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--color-cta)]" />
          </div>
          <p className="text-sm text-[var(--color-text-secondary)] mt-1 max-w-sm">
            O futuro da audição com tecnologia imersiva e design elegante.
          </p>
        </div>
        <div className="text-sm text-[var(--color-text-secondary)]">
          © {new Date().getFullYear()} Aura. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
