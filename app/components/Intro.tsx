import { RoundWeb, Spider } from "./Doodles";

/**
 * Opening scene: a spider drops in, its web bursts across the page, and the
 * page tears open. It is all CSS (see "Opening scene" in globals.css), so it
 * can't get stuck waiting for JavaScript, and it never blocks clicks.
 */
export default function Intro() {
  return (
    <div className="intro" aria-hidden>
      {/* The same picture twice, each clipped to one side of the tear. */}
      {["intro-top", "intro-bottom"].map((half) => (
        <div key={half} className={`intro-half ${half}`}>
          <div className="halftone absolute inset-0 text-night opacity-10" />
          <div className="intro-web">
            <RoundWeb className="h-full w-full" />
          </div>
          <div className="intro-spider">
            <span className="intro-thread" />
            <Spider className="h-28 w-28 rotate-180" body="#d3141d" />
          </div>
        </div>
      ))}
    </div>
  );
}
