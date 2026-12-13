import { Entry, Page } from "../components/Entry";
import { hobbies } from "../content";

export default function Hobbies() {
  return (
    <Page title="hobbies">
      <div className="space-y-8">
        {hobbies.map((h) => (
          <Entry key={h.name} title={h.name}>
            <p className="mt-2 leading-relaxed">{h.note}</p>
          </Entry>
        ))}
      </div>
    </Page>
  );
}
