const NAV = [
  ["Live AI", "#live"],
  ["Work", "#projects"],
  ["Stack", "#stack"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

/**
 * `base` is "" on the home page, where the section links are in-page anchors,
 * and "/" on other pages, so the same links lead back to the home page.
 */
export default function Header({ base = "" }: { base?: string }) {
  const onResources = base !== "";
  return (
    <header className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4">
      <a href={onResources ? "/" : "#top"} className="py-1.5 font-display text-[26px] text-bone no-underline">
        Prakash Tomar
      </a>
      <nav aria-label="Main" className="flex flex-wrap items-center gap-x-7 gap-y-1 text-[15px]">
        {NAV.map(([label, href]) => (
          <a key={href} href={onResources && href === "#contact" ? href : `${base}${href}`} className="py-2.5 text-muted no-underline transition-colors hover:text-bone">
            {label}
          </a>
        ))}
        <a
          href="/resources/"
          aria-current={onResources ? "page" : undefined}
          className={`py-2.5 no-underline transition-colors hover:text-bone ${onResources ? "text-bone" : "text-sun"}`}
        >
          Resources
        </a>
      </nav>
    </header>
  );
}
