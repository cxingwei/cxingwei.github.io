// Capture group makes split() return matches at odd indices.
const METRIC = /(~?\b\d+(?:[.,]\d+)*(?:%|M|m|k|\+)?)(?!\w)/;

/** Highlights numbers like 64%, ~3.9M, 500+ in the text. */
export default function Metrics({ text }: { text: string }) {
  return text.split(METRIC).map((part, i) => (i % 2 ? <span key={i} className="text-purple">{part}</span> : part));
}
