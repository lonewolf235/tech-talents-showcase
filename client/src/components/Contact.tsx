const EMAIL = "prakashvstomar@gmail.com";

const LINKS = [
  ["GitHub", "https://github.com/lonewolf235"],
  ["LinkedIn", "https://linkedin.com/in/lonewolf235"],
  ["Twitter", "https://twitter.com/_me_Prakash"],
  ["Instagram", "https://www.instagram.com/i_m_prakash_tomar/"],
  ["The ML Guy on Instagram", "https://www.instagram.com/themlguy/"],
];

export default function Contact() {
  return (
    <footer id="contact" className="grad-rule">
      <div className="wrap flex flex-col gap-9 pb-14 pt-[136px]">
        <h2 className="max-w-[9em] font-display leading-[0.92] tracking-[-0.04em]" style={{ fontSize: "clamp(44px, 7vw, 108px)" }}>
          Open to senior <span className="grad-text">AI/ML</span> roles
        </h2>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
          <a href={`mailto:${EMAIL}`} className="btn-bone">
            Email me
          </a>
          <a href="/Prakash_Tomar_Resume.pdf" download className="py-2.5 text-bone underline underline-offset-[6px] hover:text-white">
            Download resume
          </a>
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="link py-2.5">
              {label}
            </a>
          ))}
        </div>
        <p className="mt-12 text-[15px] text-muted">
          {EMAIL}
          <br />
          Gurgaon, India
        </p>
      </div>
    </footer>
  );
}
