const links = [
  {
    label: "Email",
    value: "hannwill999@gmail.com",
    href: "hannwill999@gmail.com",
  },
  {
    label: "Upwork",
    value: "upwork.com/freelancers/hannaholsson",
    href: "https://www.upwork.com/freelancers/~01f4f1fa0fa05af270?mp_source=share",
  },
  {
    label: "GitHub",
    value: "github.com/holsson95",
    href: "https://github.com/holsson95",
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-[1200px] px-6 py-16 sm:py-20"
    >
      <div className="rounded-panel border border-border bg-surface px-6 py-10 sm:px-10 sm:py-14">
        <span className="text-sm font-medium text-platform">Contact</span>
        <h2 className="mt-2 max-w-[28ch] font-display text-3xl font-semibold text-text sm:text-4xl">
          Tell me what off-the-shelf software isn&apos;t doing for you.
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
              className="group flex flex-col gap-1.5 rounded-control border border-border bg-bg px-4 py-3.5 transition-colors hover:border-platform"
            >
              <span className="text-sm font-medium text-muted">{link.label}</span>
              <span className="text-sm text-text group-hover:text-platform">
                {link.value}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
