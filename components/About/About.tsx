import About3d from "./About-d";
import Story from "./Story";
import Why from "./Why";
import "./About.css";

export default function About() {
  return (
    <main className="about">
      <About3d>
        <div className="intro">
          <p className="kicker">About Preface Digital Solutions</p>
          <h1>
            We don&apos;t just build websites.
            <span>We build your presence.</span>
          </h1>
          <p className="hint">Scroll to open</p>
        </div>

        <div className="outro">
          <p>Designed with care. Developed for speed.</p>
        </div>
      </About3d>

      <Story />
      <Why />
    </main>
  );
}