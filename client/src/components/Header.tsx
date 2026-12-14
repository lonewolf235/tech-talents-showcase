const NAV = [
  ["Live AI", "#live"],
  ["Work", "#projects"],
  ["Stack", "#stack"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

export default function Header() {
  return (
    <header className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4">
      <a href="#top" className="py-1.5 font-display text-[26px] text-bone no-underline">
        Prakash Tomar
      </a>
      <nav aria-label="Main" className="flex flex-wrap items-center gap-x-7 gap-y-1 text-[15px]">
        {NAV.map(([label, href]) => (
          <a key={href} href={href} className="py-2.5 text-muted no-underline transition-colors hover:text-bone">
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
