import { useEffect, useRef, useState, createContext, useContext } from "react";
import {
  HashRouter,
  Routes,
  Route,
  NavLink,
  Outlet,
  Link,
} from "react-router-dom";
import logo from "./assets/logo-mdm.png";
import hero from "./assets/header-montdemarsan.jpg";

/* ========= Données démo ========= */
const streams = [
  {
    key: "montdemarsan",
    label: "Radio MDM – Mont-de-Marsan",
    url: "https://stream.radio-mdm.fr:8443/stream.mp3",
  },
  {
    key: "banos",
    label: "Radio MDM – Banos",
    url: "https://stream.radio-mdm.fr:8443/banos.mp3",
  },
];

const podcasts = [
  {
    id: 1,
    title: "Le Mag des Landes",
    show: "Magazine",
    duration: "28:34",
    img: "https://picsum.photos/seed/mdm-p1/800/600",
    alt: "Studio radio",
  },
  {
    id: 2,
    title: "Session Live – Artiste local",
    show: "Musique",
    duration: "42:10",
    img: "https://picsum.photos/seed/mdm-p2/800/600",
    alt: "Session live",
  },
  {
    id: 3,
    title: "Débrief Sport – J6",
    show: "Sport",
    duration: "31:22",
    img: "https://picsum.photos/seed/mdm-p3/800/600",
    alt: "Sport",
  },
  {
    id: 4,
    title: "Carte Blanche – Invité",
    show: "Culture",
    duration: "24:05",
    img: "https://picsum.photos/seed/mdm-p4/800/600",
    alt: "Culture",
  },
  {
    id: 5,
    title: "Éco Local – Marché & emploi",
    show: "Économie",
    duration: "18:57",
    img: "https://picsum.photos/seed/mdm-p5/800/600",
    alt: "Économie",
  },
  {
    id: 6,
    title: "Grand Entretien",
    show: "Interview",
    duration: "54:43",
    img: "https://picsum.photos/seed/mdm-p6/800/600",
    alt: "Interview",
  },
];

const news = [
  {
    id: 1,
    title: "Concert solidaire à Mont-de-Marsan",
    category: "Culture",
    img: "https://picsum.photos/seed/mdm-n1/800/600",
    alt: "Concert",
  },
  {
    id: 2,
    title: "Foot – Résultats du week-end",
    category: "Sport",
    img: "https://picsum.photos/seed/mdm-n2/800/600",
    alt: "Foot",
  },
  {
    id: 3,
    title: "Ouverture d'un tiers-lieu associatif",
    category: "Local",
    img: "https://picsum.photos/seed/mdm-n3/800/600",
    alt: "Tiers-lieu",
  },
];

const events = [
  {
    id: 1,
    title: "Plateau en direct – Place St-Roch",
    date: "Ven 27",
    time: "18:30",
    location: "Mont-de-Marsan",
    img: "https://picsum.photos/seed/mdm-e1/800/600",
    alt: "Plateau public",
  },
  {
    id: 2,
    title: "Showcase acoustique – Studio MDM",
    date: "Sam 28",
    time: "17:00",
    location: "Studios Radio MDM",
    img: "https://picsum.photos/seed/mdm-e2/800/600",
    alt: "Showcase",
  },
  {
    id: 3,
    title: "Émission spéciale – Basket Landes",
    date: "Mar 31",
    time: "20:00",
    location: "Arènes",
    img: "https://picsum.photos/seed/mdm-e3/800/600",
    alt: "Basket",
  },
];

const galleryImages = [
  "https://picsum.photos/seed/mdm-g1/800/800",
  "https://picsum.photos/seed/mdm-g2/800/800",
  "https://picsum.photos/seed/mdm-g3/800/800",
  "https://picsum.photos/seed/mdm-g4/800/800",
  "https://picsum.photos/seed/mdm-g5/800/800",
  "https://picsum.photos/seed/mdm-g6/800/800",
];

/* ========= Player Context ========= */
const PlayerCtx = createContext(null);
const usePlayer = () => useContext(PlayerCtx);

/* ========= App (Router + Provider) ========= */
export default function App() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStream, setCurrentStream] = useState(streams[0]);

  const togglePlay = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) {
      a.play();
      setIsPlaying(true);
    } else {
      a.pause();
      setIsPlaying(false);
    }
  };

  const switchStream = (s) => {
    const a = audioRef.current;
    setCurrentStream(s);
    if (!a) return;
    const wasPlaying = !a.paused;
    a.src = s.url;
    a.load();
    if (wasPlaying) a.play();
  };

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    a.addEventListener("play", onPlay);
    a.addEventListener("pause", onPause);
    return () => {
      a.removeEventListener("play", onPlay);
      a.removeEventListener("pause", onPause);
    };
  }, []);

  return (
    <HashRouter>
      <PlayerCtx.Provider
        value={{ audioRef, isPlaying, currentStream, togglePlay, switchStream }}
      >
        <Layout />
      </PlayerCtx.Provider>
    </HashRouter>
  );
}

/* ========= Layout (header responsive, outlet, footer, player) ========= */
function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <Style />
      <header className="header glass">
        <div className="container row space">
          <div className="brand">
            <img src={logo} alt="Radio MDM" className="logoImg" />
            <div>
              <div className="brandTitle">Radio MDM</div>
              <div className="brandSub">101.1 • 93.8 – Landes</div>
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="nav desktop">
            <Nav to="/">Accueil</Nav>
            <Nav to="/ecouter">Écouter</Nav>
            <Nav to="/podcasts">Podcasts</Nav>
            <Nav to="/actus">Actualités</Nav>
            <Nav to="/agenda">Agenda</Nav>
            <Nav to="/galerie">Galerie</Nav>
            <Nav to="/soutenir" className="ctaLink">
              Nous soutenir
            </Nav>
          </nav>

          {/* Mobile toggle */}
          <button
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="burger mobile"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {/* Mobile off-canvas */}
        <div
          id="mobile-nav"
          className={`mobilePanel ${menuOpen ? "open" : ""}`}
        >
          <nav className="mobileNav">
            <Nav to="/" onClick={closeMenu}>
              Accueil
            </Nav>
            <Nav to="/ecouter" onClick={closeMenu}>
              Écouter
            </Nav>
            <Nav to="/podcasts" onClick={closeMenu}>
              Podcasts
            </Nav>
            <Nav to="/actus" onClick={closeMenu}>
              Actualités
            </Nav>
            <Nav to="/agenda" onClick={closeMenu}>
              Agenda
            </Nav>
            <Nav to="/galerie" onClick={closeMenu}>
              Galerie
            </Nav>
            <Nav to="/soutenir" className="ctaLink" onClick={closeMenu}>
              Nous soutenir
            </Nav>
          </nav>
        </div>

        {/* Backdrop */}
        {menuOpen && <div className="backdrop" onClick={closeMenu} />}
      </header>

      {/* Routes */}
      <Routes>
        <Route element={<OutletWrapper />}>
          <Route index element={<Home />} />
          <Route path="ecouter" element={<Live />} />
          <Route path="podcasts" element={<Podcasts />} />
          <Route path="actus" element={<Actus />} />
          <Route path="agenda" element={<Agenda />} />
          <Route path="galerie" element={<Galerie />} />
          <Route path="soutenir" element={<Soutenir />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>

      <Footer />

      {/* Lecteur persistant */}
      <Player />
    </>
  );
}

function OutletWrapper() {
  return (
    <main>
      <Outlet />
    </main>
  );
}

/* ========= Pages ========= */
function Home() {
  const { togglePlay, currentStream, switchStream } = usePlayer();
  return (
    <>
      <section className="hero hero-photo" style={{ "--hero": `url(${hero})` }}>
        <div className="container">
          <div className="kicker">En direct • Radio MDM</div>
          <h1>
            La radio des Landes —{" "}
            <span className="gradTxt">en direct & en podcast</span>
          </h1>
          <p>Infos locales, culture, sport et musique.</p>
          <div className="chipRow">
            {streams.map((s) => (
              <button
                key={s.key}
                className={`chip neo ${
                  s.key === currentStream.key ? "chipActive" : ""
                }`}
                onClick={() => switchStream(s)}
              >
                {s.label}
              </button>
            ))}
          </div>
          <button className="btnPrimary pulse" onClick={togglePlay}>
            ▶ Écouter
          </button>
          <div style={{ marginTop: 8 }}>
            <Link className="link" to="/ecouter">
              Accéder au lecteur complet →
            </Link>
          </div>
        </div>
      </section>

      <section className="container">
        <SectionHead
          title="Derniers podcasts"
          link={{ to: "/podcasts", label: "Tous les podcasts →" }}
        />
        <Cards
          items={podcasts}
          render={(p) => (
            <Card
              key={p.id}
              img={p.img}
              alt={p.alt}
              pill={p.show}
              title={p.title}
            >
              <div className="row space">
                <span className="muted">⏱ {p.duration}</span>
                <button className="btnGhost">Écouter</button>
              </div>
            </Card>
          )}
        />
      </section>

      <section className="alt altBlue">
        <div className="container">
          <SectionHead
            title="Actualités"
            link={{ to: "/actus", label: "Toutes les actus →" }}
          />
          <Cards
            items={news}
            render={(n) => (
              <Card
                key={n.id}
                img={n.img}
                alt={n.alt}
                pill={n.category}
                title={n.title}
              >
                <p className="muted">Résumé court de l'article…</p>
              </Card>
            )}
          />
        </div>
      </section>

      <section className="container">
        <SectionHead
          title="Agenda"
          link={{ to: "/agenda", label: "Tout l’agenda →" }}
        />
        <Cards
          items={events}
          render={(e) => (
            <Card
              key={e.id}
              img={e.img}
              alt={e.alt}
              pill={e.date}
              title={e.title}
            >
              <div className="muted">
                🕒 {e.time} · 📍 {e.location}
              </div>
            </Card>
          )}
        />
      </section>
    </>
  );
}

function Live() {
  const { isPlaying, togglePlay, currentStream, switchStream } = usePlayer();
  return (
    <section className="container">
      <SectionHead title="Écouter en direct" />
      <p>Sélectionnez un flux puis lancez la lecture.</p>
      <div className="chipRow">
        {streams.map((s) => (
          <button
            key={s.key}
            className={`chip neo ${
              s.key === currentStream.key ? "chipActive" : ""
            }`}
            onClick={() => switchStream(s)}
          >
            {s.label}
          </button>
        ))}
      </div>
      <button className="btnPrimary" onClick={togglePlay}>
        {isPlaying ? "Pause" : "▶ Play"}
      </button>
      <p className="muted small" style={{ marginTop: 10 }}>
        LIVE MP3 • Titre en cours – Artiste
      </p>
    </section>
  );
}

function Podcasts() {
  return (
    <section className="container">
      <SectionHead title="Podcasts" />
      <Cards
        items={podcasts}
        render={(p) => (
          <Card
            key={p.id}
            img={p.img}
            alt={p.alt}
            pill={p.show}
            title={p.title}
          >
            <div className="row space">
              <span className="muted">⏱ {p.duration}</span>
              <button className="btnGhost">Écouter</button>
            </div>
          </Card>
        )}
      />
    </section>
  );
}

function Actus() {
  return (
    <section className="container">
      <SectionHead title="Actualités" />
      <Cards
        items={news}
        render={(n) => (
          <Card
            key={n.id}
            img={n.img}
            alt={n.alt}
            pill={n.category}
            title={n.title}
          >
            <p className="muted">Résumé court de l'article…</p>
          </Card>
        )}
      />
    </section>
  );
}

function Agenda() {
  return (
    <section className="container">
      <SectionHead title="Agenda" />
      <Cards
        items={events}
        render={(e) => (
          <Card
            key={e.id}
            img={e.img}
            alt={e.alt}
            pill={e.date}
            title={e.title}
          >
            <div className="muted">
              🕒 {e.time} · 📍 {e.location}
            </div>
          </Card>
        )}
      />
    </section>
  );
}

function Galerie() {
  return (
    <section className="container">
      <SectionHead title="Galerie" />
      <div className="mosaic">
        {galleryImages.map((src, i) => (
          <div className="mosaicItem pop" key={i}>
            <img src={src} alt={`Galerie ${i + 1}`} loading="lazy" />
          </div>
        ))}
      </div>
    </section>
  );
}

function Soutenir() {
  return (
    <section className="container grid2">
      <div>
        <SectionHead title="Soutenir Radio MDM" />
        <p className="muted">
          Dons, adhésions, mécénat : faites vivre la radio locale. Reçu fiscal.
        </p>
        <div className="row" style={{ marginTop: 8 }}>
          <button className="btnPrimary">Faire un don</button>
          <button className="btnGhost">Adhérer</button>
        </div>
      </div>
      <div className="card glass glow">
        <h3 className="cardTitle">Annonceurs & partenaires</h3>
        <p className="muted">
          Téléchargez le médiakit (audiences, formats, tarifs) et contactez la
          régie.
        </p>
        <button className="btnGhost">Médiakit</button>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="container">
      <SectionHead title="Contact" />
      <p>Studios : 40000 Mont-de-Marsan</p>
      <p>📧 contact@radio-mdm.fr &nbsp; • &nbsp; 📞 05 00 00 00 00</p>
    </section>
  );
}

function NotFound() {
  return (
    <section className="container">
      <h2 className="cardTitle">Page introuvable</h2>
      <p className="muted">Désolé, cette page n’existe pas.</p>
      <p>
        <Link className="link" to="/">
          ← Retour à l’accueil
        </Link>
      </p>
    </section>
  );
}

/* ========= UI ========= */
function Nav({ to, children, className = "", onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `navLink ${className} ${isActive ? "active" : ""}`
      }
    >
      {children}
    </NavLink>
  );
}

function SectionHead({ title, link }) {
  return (
    <div className="sectionHead">
      <h2>{title}</h2>
      {link ? (
        <Link to={link.to} className="link">
          {link.label}
        </Link>
      ) : null}
    </div>
  );
}

function Cards({ items, render }) {
  return <div className="grid3">{items.map(render)}</div>;
}

function Card({ img, alt, pill, title, children }) {
  return (
    <article className="card card-hover glow">
      {img && (
        <div className="thumb ratio-16x9">
          <img
            src={img}
            alt={alt || ""}
            loading="lazy"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          {pill ? <span className="pill">{pill}</span> : null}
        </div>
      )}
      <div className="pad">
        <h3 className="cardTitle">{title}</h3>
        {children}
      </div>
    </article>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container grid4">
        <div>
          <div className="brand">
            <img src={logo} alt="Radio MDM" className="logoImg small" />
            <div className="brandTitle">Radio MDM</div>
          </div>
          <p className="muted">La radio des Landes. 101.1 • 93.8</p>
        </div>
        <div>
          <h4 className="cardTitle">Navigation</h4>
          <ul className="list">
            <li>
              <Link to="/ecouter">Écouter en direct</Link>
            </li>
            <li>
              <Link to="/podcasts">Podcasts</Link>
            </li>
            <li>
              <Link to="/actus">Actualités</Link>
            </li>
            <li>
              <Link to="/agenda">Agenda</Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="cardTitle">Contact</h4>
          <ul className="list">
            <li>Studios : 40000 Mont-de-Marsan</li>
            <li>📧 contact@radio-mdm.fr</li>
            <li>📞 05 00 00 00 00</li>
          </ul>
        </div>
        <div>
          <h4 className="cardTitle">Légal</h4>
          <ul className="list">
            <li>
              <Link to="/mentions">Mentions légales</Link>
            </li>
            <li>
              <Link to="/confidentialite">Politique de confidentialité</Link>
            </li>
            <li>
              <Link to="/cookies">Cookies</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="copy">
        © {new Date().getFullYear()} Radio MDM – www.radio-mdm.fr
      </div>
    </footer>
  );
}

function Player() {
  const { audioRef, isPlaying, currentStream, togglePlay, switchStream } =
    usePlayer();
  return (
    <div id="live" className="player glass">
      <div className="container row playerRow">
        <button className="btnPrimary" onClick={togglePlay}>
          {isPlaying ? "Pause" : "▶ Play"}
        </button>
        <div className="track">
          <div className="title">{currentStream.label}</div>
          <div className="muted small">LIVE MP3 • Titre en cours – Artiste</div>
        </div>
        <div className="row wrap">
          {streams.map((s) => (
            <button
              key={s.key}
              className={`chip neo ${
                s.key === currentStream.key ? "chipActive" : ""
              }`}
              onClick={() => switchStream(s)}
            >
              {s.key === currentStream.key ? "En cours" : "Basculer"}
            </button>
          ))}
        </div>
      </div>
      <div className="playerGlow" />
      <audio ref={audioRef} src={currentStream.url} preload="none" />
    </div>
  );
}

/* ====== Styles DARK (fond noir) + liens en blanc ====== */
function Style() {
  return (
    <style>{`
:root{
  --blue:#0e6ffd; --blue2:#0a4dd9; --blue3:#072f9c;
  --sky:#5cc8ff; --cyan:#35e0ff;
  --yellow:#ffd54d;
  --bg:#000000;
  --text:#e6e8ef;
  --muted:#9aa5b5;
  --card:#0e1525;
  --border:#1a2333;
  --player-h: 74px;
}
*{box-sizing:border-box} body,html,#root{height:100%}
body{
  margin:0;background:var(--bg);color:var(--text);
  font-family:system-ui,-apple-system,Segoe UI,Roboto,Ubuntu,"Helvetica Neue",Arial,"Noto Sans",sans-serif
}
::selection{background:#163a7a;color:#e6f0ff}

/* Liens en BLANC partout */
a, a:visited{color:#fff}
.link{color:#fff;text-decoration:none}
.link:hover{text-decoration:underline}
.list a{color:#fff;text-decoration:none}
.list a:hover{text-decoration:underline}

.container{max-width:1100px;margin:0 auto;padding:0 16px}
.row{display:flex;gap:12px;align-items:center}
.space{justify-content:space-between}
.wrap{flex-wrap:wrap}
.grid2{display:grid;grid-template-columns:1fr;gap:24px}
.grid3{display:grid;grid-template-columns:1fr;gap:18px}
.grid4{display:grid;grid-template-columns:1fr 1fr;gap:16px}
@media (min-width:640px){ .grid3{grid-template-columns:repeat(2,1fr)} }
@media (min-width:992px){ .grid2{grid-template-columns:1fr 1fr} .grid3{grid-template-columns:repeat(3,1fr)} .grid4{grid-template-columns:repeat(4,1fr)} }

main{padding-bottom:calc(var(--player-h) + 22px + env(safe-area-inset-bottom))}

.glass{
  background:rgba(12,18,30,.7);
  backdrop-filter:saturate(140%) blur(10px);
  -webkit-backdrop-filter:saturate(140%) blur(10px);
  border-color:var(--border);
}
.gradTxt{background:linear-gradient(90deg,var(--sky),var(--cyan));
  -webkit-background-clip:text;background-clip:text;color:transparent;font-weight:800}

/* Header / Nav */
.header{position:sticky;top:0;border-bottom:1px solid var(--border);z-index:40}
.brand{display:flex;gap:10px;align-items:center;min-height:56px}
.logoImg{height:40px;width:40px;border-radius:50%;object-fit:cover;display:block}
.logoImg.small{height:32px;width:32px}
.brandTitle{font-weight:800}
.brandSub{font-size:12px;color:#7f8aa3}

/* Desktop nav */
.nav.desktop{display:none}
@media (min-width:992px){ .nav.desktop{display:flex;align-items:center;gap:0} }
.navLink{margin-left:18px;color:#fff;text-decoration:none;position:relative;padding:.6rem .2rem}
.navLink::after{content:"";position:absolute;left:0;right:0;bottom:.2rem;height:2px;
  background:linear-gradient(90deg,var(--blue2),var(--sky));transform:scaleX(0);transform-origin:left;transition:.25s}
.navLink:hover{color:#fff}
.navLink.active{color:#fff;font-weight:700}
.navLink.active::after{transform:scaleX(1)}
.ctaLink{padding:8px 12px;border-radius:999px;background:linear-gradient(90deg,var(--blue2),var(--blue));color:#fff!important;box-shadow:0 6px 18px #0a4dd94d}

/* Burger + mobile panel */
.burger{background:#0b1020;border:1px solid var(--border);border-radius:10px;padding:8px;display:flex;flex-direction:column;gap:4px}
.burger span{display:block;width:22px;height:2px;background:#c8d0e0;border-radius:2px}
.mobile{display:inline-flex}
@media (min-width:992px){ .mobile{display:none} }

.mobilePanel{
  position:fixed;top:56px;right:8px;left:8px;background:#0e1525;border:1px solid var(--border);border-radius:14px;
  box-shadow:0 20px 50px rgba(0,0,0,.45);transform:translateY(-10px);opacity:0;pointer-events:none;transition:.2s;z-index:45
}
.mobilePanel.open{transform:translateY(0);opacity:1;pointer-events:auto}
.mobileNav{display:flex;flex-direction:column;padding:10px}
.mobileNav .navLink{padding:14px 10px;margin:0;border-radius:10px}
.mobileNav .navLink:hover{background:#0b1322}
.backdrop{position:fixed;inset:0;background:rgba(0,0,0,.45);backdrop-filter:blur(2px);z-index:44}

/* Hero (photo + overlay) */
.kicker{display:inline-block;padding:6px 10px;border-radius:999px;background:linear-gradient(90deg,#ffffff14,#ffffff08);border:1px solid #ffffff22;color:#e6e8ef}
.hero{position:relative;color:#fff;padding:56px 0 44px;overflow:hidden}
.hero-photo{
  background:
    linear-gradient(180deg, rgba(5,14,34,.65), rgba(5,14,34,.75)),
    var(--hero) center/cover no-repeat;
}
.hero h1{font-size:clamp(26px, 6vw, 40px);margin:10px 0 6px;line-height:1.1}
.hero p{font-size:clamp(14px, 3.6vw, 18px);color:#d5def0}
.chipRow{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0}
.chip{border:1px solid #ffffff33;padding:10px 14px;background:#ffffff22;border-radius:999px;color:#fff;backdrop-filter:blur(2px);text-shadow:0 1px 1px #00000044}
@media (hover:hover){ .chip:hover{background:#ffffff33} }
.neo{border:2px solid transparent;background:
  linear-gradient(#ffffff22,#ffffff22) padding-box,
  linear-gradient(120deg,var(--cyan),var(--blue),var(--blue3)) border-box}
.chipActive{background:linear-gradient(90deg,var(--yellow),#fff);color:#0a1842;border-color:transparent}
.btnPrimary{background:linear-gradient(90deg,var(--blue2),var(--blue));color:#fff;border:none;border-radius:12px;padding:12px 18px;font-weight:800;cursor:pointer;box-shadow:0 10px 24px rgba(14,111,253,.35)}
.btnPrimary:active{transform:translateY(1px)}
.pulse{animation:pulse 2.2s ease-in-out infinite}
@keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(14,111,253,.45)}50%{box-shadow:0 0 0 12px rgba(14,111,253,0)}}

/* Sections / cartes */
.sectionHead{display:flex;align-items:center;justify-content:space-between;margin:22px 0 12px}
.sectionHead h2{position:relative;padding-left:12px;margin:0;font-size:clamp(20px,4.5vw,28px)}
.sectionHead h2::before{content:"";position:absolute;left:0;top:50%;transform:translateY(-50%);width:6px;height:18px;border-radius:4px;background:linear-gradient(180deg,var(--blue),var(--cyan))}
.alt{background:#060a14;border-top:1px solid var(--border);border-bottom:1px solid var(--border)}
.altBlue{background:linear-gradient(180deg,#060a14,#0a1222)}
.altBlueLight{background:linear-gradient(180deg,#050911,#070e1a)}

/* Cards */
.card{background:var(--card);border:1px solid var(--border);border-radius:18px;overflow:hidden}
.card-hover{transition:transform .2s ease, box-shadow .2s ease, border-color .2s ease}
@media (hover:hover){ .card-hover:hover{transform:translateY(-4px);box-shadow:0 16px 30px rgba(0,0,0,.45);border-color:#28406a} }
.glow{box-shadow:0 8px 22px rgba(0,0,0,.35)}
.pad{padding:16px}
.cardTitle{margin:6px 0 10px;font-size:18px;color:#f0f3ff}
.pill{position:absolute;left:10px;top:10px;background:#00000088;color:#e6e8ef;font-weight:700;border:1px solid #2a3b55;border-radius:999px;padding:6px 12px;font-size:12px;z-index:2}
.muted{color:var(--muted)}
.small{font-size:12px}

/* Thumbs + voile bleu */
.thumb{position:relative;overflow:hidden;background:#0b1322}
.thumb img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transform:scale(1.02);transition:transform .35s ease}
.thumb::after{
  content:"";position:absolute;inset:0;
  background:linear-gradient(180deg, rgba(14,111,253,.45), rgba(7,47,156,.45));
  mix-blend-mode:multiply;opacity:.85;transition:opacity .25s ease;pointer-events:none;z-index:1;
}
@media (hover:hover){
  .card-hover:hover .thumb img{transform:scale(1.06)}
  .card-hover:hover .thumb::after{opacity:0}
}
.ratio-16x9{padding-top:56.25%}
@media (prefers-reduced-motion:reduce){ .thumb::after{transition:none} }
.thumb:active::after{opacity:.2}

/* Galerie */
.mosaic{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:12px}
.mosaicItem{position:relative;overflow:hidden;border-radius:14px;border:1px solid var(--border);background:#0b1322}
.mosaicItem img{width:100%;height:100%;object-fit:cover;display:block;aspect-ratio:1/1}
.pop{transition:transform .25s ease, box-shadow .25s ease}
@media (hover:hover){ .pop:hover{transform:translateY(-2px);box-shadow:0 14px 28px rgba(0,0,0,.4)} }
@media (min-width:768px){ .mosaic{grid-template-columns:repeat(3,1fr)} }

.hint{color:#8fa3bd; font-size:14px}

/* Footer */
.footer{background:#060a14;border-top:1px solid var(--border);margin-top:40px}
.footer .container{padding-top:24px;padding-bottom:24px}
.list{list-style:none;margin:8px 0 0;padding:0}
.list li{margin:6px 0}
.copy{border-top:1px solid var(--border);text-align:center;padding:10px;color:#7e8aa3;font-size:12px}

/* Player (dark) */
.player{
  position:fixed;left:0;right:0;bottom:0;
  border-top:1px solid var(--border);
  background:rgba(8,12,20,.92);backdrop-filter:blur(10px);
  z-index:50;padding-bottom:env(safe-area-inset-bottom)
}
.playerRow{gap:12px;flex-wrap:wrap}
.player .btnPrimary{min-height:44px}
.track{min-width:0;flex:1}
.title{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:700;color:#f3f6ff}
.playerGlow{position:absolute;inset:0;pointer-events:none;background:radial-gradient(500px 60px at 20% 0%, rgba(14,111,253,.18), transparent 60%)}
@media (min-width:992px){ .playerRow{flex-wrap:nowrap} }

/* Spacings */
main section{padding:26px 0}
p{margin:8px 0 0}
`}</style>
  );
}
