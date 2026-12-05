import Link from "next/link";
import "./Header.scss";

const Header = () => {
  return (
    <header className="website-header">
      <div className="website-header__container">
        {/* LOGO */}
        <Link href="/" className="website-header__logo">
          <svg
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <ellipse cx="24" cy="24" rx="8" ry="21"
              stroke="currentColor"
              strokeWidth="2.4"
            />
            <ellipse cx="24" cy="24" rx="8" ry="21"
              transform="rotate(60 24 24)"
              stroke="currentColor"
              strokeWidth="2.4"
            />
            <ellipse cx="24"
              cy="24"
              rx="8"
              ry="21"
              transform="rotate(120 24 24)"
              stroke="currentColor"
              strokeWidth="2.4"
            />
            <circle cx="24" cy="24" r="3" fill="currentColor" />
          </svg>

          <span>SimuNexa</span>
        </Link>

        {/* NAVIGATION */}
        <nav className="website-header__nav" aria-label="Main navigation">
          <Link href="/" className="active">
            Home
          </Link>

          <Link href="/explore" className="website-header__explore">
            Explore
            <i className="ri-arrow-down-s-line" />
          </Link>

          <Link href="/subjects">Subjects</Link>

          <Link href="/experiments">Experiments</Link>

          <Link href="/about">About</Link>
        </nav>

        {/* ACTION BUTTONS */}
        <div className="website-header__actions">
          <Link
            href="/login"
            className="website-header__login"
          >
            Log In
          </Link>

          <Link
            href="/register"
            className="website-header__signup"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
