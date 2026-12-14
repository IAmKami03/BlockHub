// Top navigation bar shared by every page.
import { Link } from "react-router-dom";

const links = ["Jobs", "Documentation", "Marketplace", "Course", "About", "Contact"];

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo">BlockHub</Link>

        {/* Main site links */}
        <nav aria-label="Main" className="navbar__links">
          {links.map((l) => (
            <a key={l} href={`/${l.toLowerCase()}`}>{l}</a>
          ))}
        </nav>

        {/* Right side: wallet button (disabled, "Soon") + profile avatar */}
        <div className="navbar__actions">
          <button className="btn btn--ghost" disabled>Connect Wallet (Soon)</button>
          <span className="avatar" aria-label="Your profile" />
        </div>
      </div>
    </header>
  );
}
