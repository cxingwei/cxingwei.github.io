import type { ReactNode } from "react";

export function Page({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <h1 className="mb-10 text-3xl font-bold text-snow-bright sm:text-4xl">{title}</h1>
      {children}
    </>
  );
}

/** `side` is the right-hand slot, e.g. a company logo. */
type EntryProps = { title: ReactNode; meta?: ReactNode; stack?: string[]; side?: ReactNode; children: ReactNode };

export function Entry({ title, meta, stack = [], side, children }: EntryProps) {
  return (
    <article>
      <div className="flex items-start justify-between gap-6">
        <div className="min-w-0">
          <h2 className="text-xl font-bold text-frost sm:text-2xl">{title}</h2>
          {meta && <p className="mt-1">{meta}</p>}
          {stack.length > 0 && <p className="mt-1 text-sm text-green">{stack.join(" · ")}</p>}
        </div>
        {side && <div className="shrink-0">{side}</div>}
      </div>
      {children}
    </article>
  );
}
