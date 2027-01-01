import { Analytics } from "@vercel/analytics/react";
import Header from "@/components/Header";
import Contact from "@/components/Contact";
import Reveal from "@/components/Reveal";
import { DOWNLOADS, REELS, INSTAGRAM, WHATSAPP, type Download } from "@/data/resources";

function DownloadCard({ item, index }: { item: Download; index: number }) {
  return (
    <article className="flex flex-wrap gap-x-16 gap-y-6 border-t border-line pt-10">
      <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
        <p className="font-mono text-sm text-muted">
          {String(index + 1).padStart(2, "0")} / {item.kind} / PDF, {item.pages} pages
        </p>
        <h3 className="font-display leading-[1.02]" style={{ fontSize: "clamp(32px, 3.6vw, 52px)" }}>
          {item.title}
        </h3>
        <p className="max-w-[34em] text-soft">{item.description}</p>
        <div className="mt-2 flex flex-wrap items-center gap-x-7 gap-y-2">
          <a href={item.file} target="_blank" rel="noopener" className="btn-flare">
            Get the PDF
          </a>
          {item.reel ? (
            <a href={item.reel} target="_blank" rel="noopener noreferrer" className="link py-2.5">
              Watch the reel
            </a>
          ) : null}
        </div>
      </div>
      <ul className="flex min-w-0 flex-[1_1_300px] flex-col justify-center gap-2.5">
        {item.points.map((point, i) => (
          <li key={point} className="flex items-baseline gap-4 text-soft">
            <span className="w-6 shrink-0 font-mono text-sm text-muted">{i + 1}</span>
            {point}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Resources() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-bone focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <Header base="/" />
      <main id="main">
        <section id="top" className="wrap flex flex-col gap-7 pb-24 pt-16">
          <p className="font-mono text-sm text-muted">The ML Guy / Free resources</p>
          <h1 className="max-w-[11em] font-display leading-[0.95] tracking-[-0.04em]" style={{ fontSize: "clamp(44px, 7vw, 104px)" }}>
            Roadmaps and checklists for learning <span className="grad-text">AI</span>
          </h1>
          <p className="max-w-[36em] text-[19px] text-soft">
            Everything I share on @themlguy, in one place. Free to download, no sign-up. New ones land here as the reels go out.
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <a href="#downloads" className="btn-bone">
              See the downloads
            </a>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="link py-2.5">
              Follow @themlguy
            </a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="link py-2.5">
              Join the WhatsApp community
            </a>
          </div>
        </section>

        <section id="downloads" className="grad-rule">
          <Reveal className="wrap flex flex-col gap-12 py-28">
            <h2 className="display">Downloads</h2>
            {DOWNLOADS.map((item, i) => (
              <DownloadCard key={item.file} item={item} index={i} />
            ))}
          </Reveal>
        </section>

        <section id="reels" className="grad-rule">
          <Reveal className="wrap flex flex-col gap-8 py-28">
            <h2 className="display mb-6">Reels</h2>
            {REELS.map((reel) => (
              <a
                key={reel.url}
                href={reel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-wrap items-baseline gap-x-10 gap-y-1 border-t border-line pt-6 text-bone no-underline"
              >
                <h3 className="flex-[1_1_480px] font-display text-[28px] leading-tight transition-colors group-hover:text-sun">{reel.title}</h3>
                <p className="flex-[0_1_200px] font-mono text-sm text-muted">{reel.topic}</p>
              </a>
            ))}
          </Reveal>
        </section>

        <section id="community" className="grad-rule">
          <Reveal className="wrap flex flex-wrap items-center gap-x-16 gap-y-8 py-28">
            <h2 className="display min-w-0 flex-[1_1_380px]">Learn with others</h2>
            <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
              <p className="text-soft">
                A free WhatsApp community for people learning ML and AI. One group for anyone starting out, one for going deeper, with weekly AI news, challenges and roadmaps.
              </p>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-flare">
                  Join on WhatsApp
                </a>
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="link py-2.5">
                  Follow on Instagram
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <Contact />
      <Analytics />
    </>
  );
}
