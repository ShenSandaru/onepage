interface FooterProps {
  name: string;
}

export async function Footer({ name }: FooterProps) {
  "use cache";
  const year = new Date().getFullYear();

  return (
    <footer className="animate-fade-up animate-delay-3 mt-12 border-t border-white/[0.06] pt-5 sm:mt-14 sm:pt-6">
      <div className="flex flex-col items-center justify-between gap-2 text-center text-xs text-[#6B7485] sm:flex-row sm:text-left">
        <p className="flex flex-wrap items-center justify-center gap-1.5 sm:justify-start">
          <span>Made with</span>
          <span role="img" aria-label="love">
            ❤️
          </span>
          <span>by {name}</span>
        </p>
        <p className="font-mono text-[11px] text-[#565F6F]">© {year}</p>
      </div>
    </footer>
  );
}
