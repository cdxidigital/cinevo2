import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDownRight, Play, ShieldCheck } from "lucide-react";
import { InstallerCards, PhoneApps } from "@/components/cinevo/installers";
import { Logo, Mark } from "@/components/cinevo/logo";
import { LandingAuth } from "@/components/cinevo/account";
import { Reveal } from "@/components/cinevo/cine-motion";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { useCinevo } from "@/lib/cinevo-store";
import { THEMES } from "@/lib/library";

export const Route = createFileRoute("/")({ component: Home });

const POSTERS = [
  "neon-blade",
  "glass-harbor",
  "midnight-protocol",
  "tokyo-neon",
  "ember-choir",
  "northbridge",
  "crimson-code",
  "stillwater",
];

const STEPS = [
  { n: "01", t: "Sign in", d: "This house is private to you. A passkey, a phone, or a password puts your name on the seat." },
  { n: "02", t: "Bring the library", d: "Plex, Jellyfin, a folder, or CINEVO Server. Pick the sections. Leave the rest." },
  { n: "03", t: "Press play", d: "Direct where the browser can play the file. Converted by your own server where it cannot. Nothing is published." },
];

const VALUES = [
  { v: "Community", d: "Share a room with a person, not the internet", c: "#EA46A2" },
  { v: "Innovation", d: "Your server, your player, every screen", c: "#8403E4" },
  { v: "Transparency", d: "Media stays where it lives; nothing is published", c: "#4CB8F1" },
];

const HOUSE = [
  { t: "Your home cinema", d: "Turn the lights down and the house follows: warm lamps, dark glass, and a screen that stays the star. No feeds. No trailers for things you do not own." },
  { t: "Your collection, front and centre", d: "Posters, seasons, and watch next, lined up the way you like them. Nothing is pushed, hidden, or sold to you." },
  { t: "Your rules", d: "Decide who can walk in, which rooms they see, and when the lights come up. Sharing is a choice you make for a person." },
];

function EnterHouse({
  className = "public-primary",
  signedOut = "Sign in",
  signedIn = "Enter library",
}: {
  className?: string;
  signedOut?: string;
  signedIn?: string;
}) {
  const { user, isPending } = useCurrentUserState();
  if (isPending || !user || user.isDevFallback) {
    return (
      <Link to="/login" search={{ mode: "in" }} className={className}>
        <Play size={15} fill="currentColor" /> {signedOut}
      </Link>
    );
  }
  return (
    <Link to="/app" className={className}>
      <Play size={15} fill="currentColor" /> {signedIn}
    </Link>
  );
}

function Home() {
  const theme = useCinevo((s) => s.prefs.theme);
  const setTheme = useCinevo((s) => s.setTheme);

  return (
    <div className="public-home">
      <header className="public-nav">
        <Link to="/" aria-label="CINEVO" className="public-nav__mark">
          <Mark />
        </Link>
        <nav aria-label="Homepage">
          <Link to="/app" search={{ room: "library" }}>
            Your library
          </Link>
          <Link to="/node">Server</Link>
          <Link to="/help">Help</Link>
        </nav>
        <div className="public-nav__actions">
          <LandingAuth />
        </div>
      </header>

      <main>
        <section className="public-hero" aria-labelledby="public-hero-title">
          <img src="/stills/hero-theater.jpg" alt="" className="public-hero__still" />
          <div className="public-hero__veil" />
          <div className="public-hero__content">
            <Logo size="xl" layout="stacked" tagline={false} className="public-hero__logo" />
            <p className="public-kicker">Cinema Elevated</p>
            <h1 id="public-hero-title">
              <span>Your media.</span>
              <em>Your moment.</em>
            </h1>
            <p>
              The films and shows you already keep, playing like a cinema. Plex, Jellyfin, or a folder at home — one house, every screen.
            </p>
            <div className="public-hero__actions">
              <EnterHouse />
              <a className="public-secondary" href="#downloads">
                Get the apps <ArrowDownRight size={16} />
              </a>
            </div>
            <div className="public-hero__note">
              <ShieldCheck size={16} />
              <span>
                <b>Private from the first connection</b>
                <small>Personal media stays on your computer or the server you own.</small>
                <small className="public-values-line">Community · Innovation · Transparency</small>
              </span>
            </div>
          </div>
          <div className="home-marquee" aria-hidden="true">
            <div className="home-marquee__track">
              {[...POSTERS, ...POSTERS].map((id, i) => (
                <img key={`${id}-${i}`} src={`/posters/${id}.jpg`} alt="" />
              ))}
            </div>
          </div>
        </section>

        <section className="home-reel" aria-labelledby="home-reel-title">
          <Reveal as="header">
            <div>
              <span className="public-kicker">GLASS THEMES</span>
              <h2 id="home-reel-title">Eight houses. Pick the mood.</h2>
            </div>
            <p>Eight looks cut from the CINEVO palette — magenta, cyan, amber, and violet on black. Same layout, and the mark stays easy to read. Nothing plays until you connect a library, or open the labelled Preview House inside.</p>
          </Reveal>
          <div className="theme-rail" role="listbox" aria-label="Glass themes">
            {THEMES.map((item) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={theme === item.id}
                className={theme === item.id ? "is-on" : undefined}
                onClick={() => setTheme(item.id)}
              >
                <i className="swatch" data-swatch={item.id} />
                <b>{item.label}</b>
                <small>{item.feel}</small>
              </button>
            ))}
          </div>
          <div className="home-library-steps">
            {STEPS.map((step, i) => (
              <Reveal key={step.n} as="article" delay={i * 90}>
                <span>{step.n}</span>
                <h3>{step.t}</h3>
                <p>{step.d}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="home-highlights" aria-labelledby="house-title">
          <Reveal as="header">
            <span className="public-kicker">WITH YOU, NOT AROUND YOU</span>
            <h2 id="house-title">A house made for one person.</h2>
          </Reveal>
          <p className="home-lead">Set it up once. Keep your media where it lives. Nothing about the app asks you to be a regular, a subscriber, or a fan.</p>
          <ul className="home-values">
            {VALUES.map((item) => (
              <li key={item.v}>
                <i style={{ background: item.c }} />
                <span>
                  <b>{item.v}</b> · {item.d}
                </span>
              </li>
            ))}
          </ul>
          <div className="home-highlights__grid">
            {HOUSE.map((item, i) => (
              <Reveal key={item.t} delay={i * 70}>
                <article className="home-highlight">
                  <h3>{item.t}</h3>
                  <p>{item.d}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="home-highlights" aria-labelledby="where-title">
          <Reveal as="header">
            <span className="public-kicker">YOUR SERVER, YOUR RULES</span>
            <h2 id="where-title">Where does it live?</h2>
          </Reveal>
          <div className="home-highlights__grid">
            <article className="home-highlight">
              <h3>Run CINEVO Server</h3>
              <p>Your own box, from a mini PC to a rack. One home for the house, the rooms, and the lights.</p>
              <Link to="/node">Get CINEVO Server</Link>
            </article>
            <article className="home-highlight">
              <h3>Bring Plex or Jellyfin</h3>
              <p>Sign in with your Plex account, or point Jellyfin at the house. CINEVO reads the shelves and stays out of the way.</p>
              <Link to="/app" search={{ room: "library" }}>Connect a library</Link>
            </article>
            <article className="home-highlight">
              <h3>Play it in a browser</h3>
              <p>Nothing to install on a laptop or a phone. Open the house and press play.</p>
              <EnterHouse className="public-text-link" signedOut="Sign in" signedIn="Enter library" />
            </article>
          </div>
        </section>

        <section className="home-downloads" id="downloads">
          <Reveal>
            <span className="public-kicker">TWO APPS</span>
            <h2 className="mt-4 font-ui text-4xl font-semibold leading-tight tracking-tight md:text-5xl">Server at home. Player everywhere.</h2>
            <p className="mt-4 mb-10 max-w-xl text-sm text-cine-muted">
              CINEVO Server stays on the computer that holds the files. CINEVO is the player — web, Windows, Android, iPhone, TV, and remote.
            </p>
          </Reveal>
          <Reveal delay={40}>
            <p className="public-kicker">CINEVO SERVER</p>
            <h2 className="mt-3 mb-5 font-ui text-2xl font-semibold tracking-tight">Install where the library lives.</h2>
            <InstallerCards />
          </Reveal>
          <Reveal delay={120}>
            <p className="public-kicker mt-14">CINEVO PLAYER</p>
            <h2 className="mt-4 font-ui text-3xl font-semibold tracking-tight md:text-4xl">One player. Every screen.</h2>
            <p className="mt-3 mb-6 max-w-xl text-sm text-cine-muted">
              One player for Windows, the web, a phone, and a television. The Android remote is a separate signed app. The files stay on the server you choose.
            </p>
            <PhoneApps />
          </Reveal>
        </section>

        <section className="home-closing">
          <Reveal>
            <span className="public-kicker">
              <Mark className="public-kicker__gem" /> CINEVO · CINEMA ELEVATED
            </span>
            <h2>
              Your media.
              <br />
              <em>Your moment.</em>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p>Sign in, connect a library, or step into the Preview House and press play.</p>
            <EnterHouse signedOut="Sign in" signedIn="Enter library" />
          </Reveal>
        </section>
      </main>

      <footer className="public-footer">
        <Link to="/" className="public-brand" aria-label="CINEVO home">
          <Logo size="lg" layout="stacked" />
        </Link>
        <div>
          <nav className="public-footer__links" aria-label="More">
            <Link to="/node">Server</Link>
            <Link to="/help">Help</Link>
            <Link to="/legal/privacy">Privacy</Link>
            <Link to="/legal/terms">Terms</Link>
          </nav>
          <p className="public-footer__credit">
            Cinema Elevated · Community · Innovation · Transparency
          </p>
          <p className="public-footer__credit">
            © 2026 CINEVO — a{" "}
            <a href="https://www.fourtee2.digital" target="_blank" rel="noreferrer">
              fourtee2
            </a>{" "}
            project. Published by fourtee2digital, developed by cdxidigital.
          </p>
        </div>
        <EnterHouse className="public-footer__enter" signedOut="Sign in" signedIn="Enter library" />
      </footer>
    </div>
  );
}
