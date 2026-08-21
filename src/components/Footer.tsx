export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-2 px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Hannah Olsson</span>
        <span className="text-sm text-muted">Built with Next.js, deployed on Vercel</span>
      </div>
    </footer>
  );
}
