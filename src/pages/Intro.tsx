import City from "../components/City";
import { about, name, photo } from "../content";

export default function Intro() {
  return (
    <>
      <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:gap-8 sm:text-left">
        <img src={photo} alt={name} className="aspect-[4/5] w-36 shrink-0 rounded-lg border-2 border-nord3 object-cover sm:w-44" />
        <div>
          <h1 className="text-4xl font-bold text-snow-bright sm:text-5xl">{name}</h1>
          <p className="mt-4 text-lg leading-relaxed">{about}</p>
        </div>
      </div>
      {/* Centres the scene in whatever height the panel has left (desktop, where the panel is viewport-tall). */}
      <div className="flex flex-1 items-center pt-10">
        <div className="w-full overflow-hidden rounded-md">
          <City />
        </div>
      </div>
    </>
  );
}
