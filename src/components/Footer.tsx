interface FooterProps {
  name: string;
}

export async function Footer({ name }: FooterProps) {
  "use cache";
  const year = new Date().getFullYear();

  return (
    <footer className="mt-8 text-center text-xs text-slate-500">
      <p className="flex items-center justify-center gap-1.5">
        <span>Made with</span>
        <span role="img" aria-label="love">
          ❤️
        </span>
        <span>by {name}</span>
      </p>
      <p className="mt-1 font-mono text-[11px] text-slate-600">© {year}</p>
    </footer>
  );
}
