import { Entry, Page } from "../components/Entry";
import GitHubMark from "../components/GitHubMark";
import Metrics from "../components/Metrics";
import { projects } from "../content";

export default function Projects() {
  return (
    <Page title="projects">
      <div className="space-y-8">
        {projects.map((p) => (
          <Entry key={p.name} stack={p.stack}
            title={
              <>
                {p.name}{" "}
                <a href={p.href} target="_blank" rel="noreferrer" aria-label={`${p.name} on GitHub`} className="text-comment hover:text-frost">
                  <GitHubMark className="inline size-5 align-[-0.1em] sm:size-6" />
                </a>
              </>
            }>
            <p className="mt-2 leading-relaxed"><Metrics text={p.summary} /></p>
          </Entry>
        ))}
      </div>
    </Page>
  );
}
