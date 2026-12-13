import { Entry, Page } from "../components/Entry";
import Metrics from "../components/Metrics";
import { experience } from "../content";

export default function Experience() {
  return (
    <Page title="experience">
      <div className="space-y-12">
        {experience.map((e) => (
          <Entry key={e.org} title={e.org} stack={e.stack}
            side={e.logo && <img src={e.logo} alt="" className="h-8 w-auto max-w-32 object-contain sm:h-10" />}
            meta={<><span className="text-snow-bright">{e.role}</span> <span className="text-comment">· {e.period}</span></>}>
            <ul className="mt-3 space-y-1">
              {e.points.map((p) => (
                <li key={p} className="-mx-2 flex gap-[1ch] rounded px-2 py-1 leading-relaxed hover:bg-nord1">
                  <span className="text-blue" aria-hidden>-</span>
                  <span><Metrics text={p} /></span>
                </li>
              ))}
            </ul>
            {e.photo && (
              <img src={e.photo.src} alt={e.photo.alt} loading="lazy"
                className="mx-auto mt-5 w-full rounded-md border-2 border-nord3 sm:max-w-xl" />
            )}
          </Entry>
        ))}
      </div>
    </Page>
  );
}
