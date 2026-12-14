// Site footer: logo + social icons, repeated nav links, legal row.
const nav = ["Jobs", "Documentation", "Marketplace", "About", "Contact"];
const legal = ["Disclaimer", "FAQ", "Privacy Policy", "Terms of Service"];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <a href="/" className="navbar__logo" aria-label="BlockHub home">
            <img src="/images/logo.svg" alt="BlockHub" />
          </a>
          <div className="footer__social">
            <a href="#" aria-label="Telegram">
              <img src="/images/Telegram.svg" alt="" />
            </a>
            <a href="#" aria-label="Twitter">
              <img src="/images/twitter.svg" alt="" />
            </a>
            <a href="#" aria-label="Discord">
              <img src="/images/Discord.svg" alt="" />
            </a>
          </div>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          {nav.map((n) => <a key={n} href={`/${n.toLowerCase()}`}>{n}</a>)}
        </nav>

        <div className="footer__legal">
          <span>© 2025 BlockHub. All rights reserved.</span>
          {legal.map((l) => <a key={l} href="#">{l}</a>)}
        </div>
      </div>
    </footer>
  );
}
