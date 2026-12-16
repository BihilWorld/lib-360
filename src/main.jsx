
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const config = window.SITE_CONFIG;

// Alamat file 3DVista yang benar di GitHub Pages
const TOUR_URL = '/lib-360/virtual-tour/index.htm';

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="container nav">
      <a className="brand" href="./">
        <span className="brand-mark">{config.mark}</span>
        {config.brand}
      </a>

      <button
        className="menu"
        onClick={() => setOpen(!open)}
        aria-label="Buka menu"
      >
        ☰
      </button>

      <nav className={`navlinks ${open ? 'open' : ''}`}>
        <a onClick={() => setOpen(false)} href="./#home">Beranda</a>
        <a onClick={() => setOpen(false)} href="./#about">Tentang</a>
        <a onClick={() => setOpen(false)} href="./#features">
          {config.featureNav}
        </a>
        <a onClick={() => setOpen(false)} href="./#guide">Panduan</a>
      </nav>

      <a className="nav-cta" href="?page=tour">
        Mulai Virtual Tour ↗
      </a>
    </header>
  );
}

function Home() {
  return (
    <>
      <Header />

      <main id="home">
        <section className="container hero">
          <div>
            <div className="eyebrow">JELAJAHI {config.eyebrow}</div>

            <h1>
              {config.headline}
              <br />
              <span>{config.highlight}</span>
            </h1>

            <p className="lead">{config.intro}</p>

            <div className="actions">
              <a className="primary" href="?page=tour">
                Jelajahi Virtual Tour →
              </a>

              <a className="secondary" href="#about">
                Pelajari lebih lanjut
              </a>
            </div>

            <div className="hero-note">
              Pengalaman eksplorasi dari mana saja.
            </div>
          </div>

          <div className="hero-visual">
            {config.heroImage ? (
              <img src={config.heroImage} alt={config.heroAlt} />
            ) : (
              <div className="photo-placeholder">
                <div>
                  <strong>Masukkan foto utama</strong>
                  <small>
                    Ganti file public/images/hero.jpg
                    <br />
                    dengan foto lokasi {config.location}.
                  </small>
                </div>
              </div>
            )}

            <div className="visual-tag">
              01 / VIRTUAL EXPERIENCE
            </div>
          </div>
        </section>

        <section
          className="section"
          id="about"
          style={{ background: '#fff' }}
        >
          <div className="container about-grid">
            <div>
              <div className="section-index">
                01 — TENTANG VIRTUAL TOUR
              </div>
              <h2>{config.aboutTitle}</h2>
            </div>

            <div className="about-copy">
              <p>{config.aboutText}</p>
              <p>
                Melalui tampilan panorama interaktif, pengunjung
                dapat menjelajahi area serta memperoleh gambaran
                mengenai fasilitas dan lingkungan yang tersedia.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="features">
          <div className="container">
            <div className="section-top">
              <div>
                <div className="section-index">
                  02 — YANG DAPAT DIJELAJAHI
                </div>
                <h2>
                  Kenali area dan
                  <br />
                  fasilitas {config.noun}.
                </h2>
              </div>

              <p className="section-desc">
                Temukan berbagai area melalui pengalaman visual
                yang dirancang agar mudah digunakan.
              </p>
            </div>

            <div className="cards">
              {config.features.map((f, i) => (
                <article className="card" key={f.title}>
                  <div className="card-no">0{i + 1}</div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="section"
          id="guide"
          style={{ background: '#fff' }}
        >
          <div className="container">
            <div className="section-top">
              <div>
                <div className="section-index">
                  03 — PANDUAN PENGGUNAAN
                </div>
                <h2>
                  Mulai menjelajah
                  <br />
                  dalam tiga langkah.
                </h2>
              </div>

              <p className="section-desc">
                Tidak perlu datang langsung ke lokasi untuk
                mendapatkan gambaran awal.
              </p>
            </div>

            <div className="steps">
              <article className="step">
                <div className="step-no">01</div>
                <h3>Masuk ke Virtual Tour</h3>
                <p>
                  Tekan tombol Mulai Virtual Tour pada halaman ini.
                </p>
              </article>

              <article className="step">
                <div className="step-no">02</div>
                <h3>Jelajahi Panorama</h3>
                <p>
                  Geser tampilan untuk melihat area sekitar.
                  Gunakan kontrol untuk memperbesar atau
                  memperkecil tampilan.
                </p>
              </article>

              <article className="step">
                <div className="step-no">03</div>
                <h3>Pilih Titik Informasi</h3>
                <p>
                  Tekan ikon atau hotspot pada panorama untuk
                  berpindah area atau membaca informasi.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="cta">
          <div className="container cta-inner">
            <div>
              <div
                className="eyebrow"
                style={{ color: 'var(--soft)' }}
              >
                SIAP UNTUK MENJELAJAHI?
              </div>

              <h2>{config.ctaTitle}</h2>
              <p>{config.brand} — Virtual Tour 360°</p>
            </div>

            <a className="primary" href="?page=tour">
              Masuk ke Virtual Tour ↗
            </a>
          </div>
        </section>
      </main>

      <footer className="container footer">
        <div className="footer-inner">
          <strong>{config.brand}</strong>
          <span>
            © {new Date().getFullYear()} {config.footerText}
          </span>
          <a href="#home">Kembali ke atas ↑</a>
        </div>
      </footer>
    </>
  );
}

function Tour() {
  return (
    <>
      <Header />

      <main className="container tour-page">
        <div className="tour-heading">
          <div>
            <div className="section-index">
              VIRTUAL EXPERIENCE
            </div>

            <h2>{config.brand} Virtual Tour</h2>

            <p className="section-desc">
              Jelajahi {config.location} melalui panorama 360°
              interaktif.
            </p>
          </div>

          <a className="secondary" href="./">
            ← Kembali ke Beranda
          </a>
        </div>

        <iframe
          className="tour-frame"
          src={TOUR_URL}
          title={`${config.brand} Virtual Tour`}
          allow="fullscreen; gyroscope; accelerometer"
          allowFullScreen
        />

        <p className="tour-help">
          Tips: gunakan mouse atau sentuh layar untuk menggeser
          panorama. Gunakan hotspot untuk berpindah area.
        </p>
      </main>

      <footer className="container footer">
        <div className="footer-inner">
          <strong>{config.brand}</strong>
          <span>
            © {new Date().getFullYear()} {config.footerText}
          </span>
          <a href="./">Beranda ↑</a>
        </div>
      </footer>
    </>
  );
}

function App() {
  const showTour =
    new URLSearchParams(window.location.search).get('page') === 'tour';

  return showTour ? <Tour /> : <Home />;
}

createRoot(document.getElementById('root')).render(<App />);
