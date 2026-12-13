import { useEffect, useRef, useSyncExternalStore } from "react";
import { links, name } from "./content";
import { pages } from "./pages";

// Hash routing: GitHub Pages serves one index.html, so path routes would 404 on reload.
const subscribe = (cb: () => void) => {
  addEventListener("hashchange", cb);
  return () => removeEventListener("hashchange", cb);
};
const useHash = () => useSyncExternalStore(subscribe, () => location.hash.slice(1));

const names = Object.keys(pages);
const panel = "rounded-lg border-2 border-nord3 bg-night transition-colors hover:border-frost";

export default function App() {
  const hash = useHash();
  const current = hash in pages ? hash : names[0];
  const Current = pages[current];
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    document.title = current === names[0] ? name : `${current} · ${name}`;
    main.current?.scrollTo(0, 0);
  }, [current]);

  return (
    <div className="mx-auto grid max-w-6xl gap-4 p-4 lg:h-dvh lg:grid-cols-[15rem_1fr] lg:grid-rows-[minmax(0,1fr)] lg:p-8">
      <nav aria-label="Pages" className={`${panel} flex flex-col gap-6 p-5`}>
        <div>
          <p className="mb-3 font-bold text-comment">xingwei/</p>
          {/* Tree connectors are borders, not box-drawing glyphs, so they stay joined at any line height. */}
          <ul className="flex flex-wrap gap-1 lg:ml-1.5 lg:block lg:border-l lg:border-nord3">
            {names.map((n) => (
              <li key={n} className="lg:relative lg:pl-4 lg:before:absolute lg:before:top-1/2 lg:before:left-0 lg:before:w-3 lg:before:border-t lg:before:border-nord3">
                <a href={`#${n}`} aria-current={n === current ? "page" : undefined}
                  className={`block rounded px-2 py-1 ${n === current ? "bg-nord1 font-bold text-frost" : "hover:text-snow-bright"}`}>
                  {n}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ul className="flex gap-4 text-sm lg:mt-auto lg:block lg:space-y-1">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noreferrer" className="text-comment hover:text-frost">{l.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <main ref={main} className={`${panel} flex flex-col overflow-y-auto p-6 sm:p-10`}>
        <div key={current} className="page flex flex-1 flex-col">
          <Current />
        </div>
      </main>
    </div>
  );
}
