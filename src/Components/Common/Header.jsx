
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Calendar,
  Menu,
  X,
  Moon,
  Sun,
} from "lucide-react";

import "./Header.css";
import logo from "../../assets/logo.jpeg";

function WhatsAppIcon() {
  return (
    <svg
      className="header-whatsapp-icon"
      viewBox="0 0 32 32"
      width="21"
      height="21"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.352.616 4.648 1.787 6.672L2.56 29.333l6.827-1.792A13.28 13.28 0 0 0 16.004 29.333c7.36 0 13.333-5.973 13.333-13.333S23.364 2.667 16.004 2.667Zm0 24.426a11.04 11.04 0 0 1-5.632-1.541l-.405-.24-4.053 1.061 1.083-3.952-.267-.416A11.024 11.024 0 0 1 4.907 16c0-6.123 4.976-11.093 11.097-11.093 6.12 0 11.093 4.97 11.093 11.093 0 6.123-4.973 11.093-11.093 11.093Zm6.085-8.309c-.333-.165-1.973-.976-2.28-1.088-.304-.112-.528-.165-.749.165-.224.336-.864 1.088-1.059 1.312-.195.224-.389.251-.723.085-.333-.165-1.408-.52-2.683-1.659-.992-.885-1.661-1.979-1.856-2.315-.195-.333-.021-.515.147-.68.149-.149.333-.389.501-.584.165-.195.221-.333.333-.557.112-.224.056-.419-.027-.584-.085-.165-.749-1.808-1.027-2.475-.272-.651-.547-.563-.749-.573-.195-.011-.419-.011-.64-.011-.224 0-.587.083-.893.419-.307.333-1.171 1.144-1.171 2.792 0 1.645 1.197 3.237 1.365 3.461.165.224 2.357 3.6 5.712 5.048.797.344 1.421.549 1.907.704.8.253 1.528.219 2.104.133.643-.096 1.973-.805 2.251-1.584.28-.779.28-1.445.195-1.584-.083-.139-.307-.221-.64-.389Z" />
    </svg>
  );
}

  function Header({ phoneNumber = "+91 9330701250", theme = "light", onToggleTheme }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();
    const isDark = theme === "dark";

    const navLinks = [
      { name: "Home", href: "/", type: "page" },
      { name: "About Us", href: "/about", type: "page" },
      { name: "Our Services", href: "/services", type: "page" },
      { name: "Counsellor", href: "/counsellor", type: "page" },
      { name: "Contact", href: "/contact", type: "page" },
    ];

    const closeMenu = () => {
      setMenuOpen(false);
    };

    const isLinkActive = (href) => {
      if (href === "/") {
        return location.pathname === "/";
      }

      if (href === "/services") {
        return (
          location.pathname.startsWith("/services") ||
          location.pathname.startsWith("/specialisations")
        );
      }

      if (href === "/counsellor") {
        return location.pathname.startsWith("/counsellor");
      }

      return location.pathname === href;
    };

    const whatsappNumber = phoneNumber.replace(/\D/g, "");
    const whatsappMessage =
      "Hello, I would like to know more about your counselling services.";
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage,
    )}`;

    return (
      <header className="site-header">
        <div className="header-container">
          {/* Logo and Brand */}
          <Link
            to="/"
            className="header-brand"
            onClick={closeMenu}
            aria-label="Man Ki Baat Home"
          >
            <img
              src={logo}
              alt="Man Ki Baat Logo"
              className="header-logo"
            />

            <div className="header-brand-text">
              <span className="header-title">
                MAN KI BAAT
              </span>

              <span className="header-tagline">
                Child Development &amp; Mental Health
                <br />
                Wellness Center
              </span>
            </div>
          </Link>

          {/* Main Navigation */}
          <nav
            id="main-navigation"
            className={`header-navigation ${menuOpen ? "navigation-open" : ""
              }`}
            aria-label="Main navigation"
          >
            {navLinks.map((link) => {
              const active = isLinkActive(link.href);

              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`header-nav-link ${active ? "header-nav-link-active" : ""
                    }`}
                  aria-current={active ? "page" : undefined}
                  onClick={closeMenu}
                >
                  {link.name}
                </Link>
              );
            })}

            {/* Mobile Actions */}
            <div className="mobile-header-actions">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="header-whatsapp-btn"
                aria-label="Chat on WhatsApp"
                title="Chat on WhatsApp"
                onClick={closeMenu}
              >
                <WhatsAppIcon />
              </a>

              <Link
                to="/contact"
                className="header-book-btn"
                onClick={closeMenu}
              >
                <Calendar size={16} strokeWidth={2.2} />
                <span>Book</span>
              </Link>
            </div>
          </nav>

              {/* Right Controls: Desktop Actions, Theme Toggle, Mobile Menu */}
        <div className="header-right-controls">
              <div className="header-desktop-actions">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="header-whatsapp-btn"
                  aria-label="Chat on WhatsApp"
                  title="Chat on WhatsApp"
                >
                  <WhatsAppIcon />
                </a>

                <Link
                  to="/contact"
                  className="header-book-btn"
                >
                  <Calendar size={16} strokeWidth={2.2} />
                  <span>Book</span>
                </Link>
              </div>

              <button
                type="button"
                className="header-theme-toggle"
                onClick={onToggleTheme}
                aria-label={isDark ? "Switch to light mode" : "Switch to night mode"}
                aria-pressed={isDark}
                title={isDark ? "Switch to Light Mode" : "Switch to Night / Dark Mode"}
              >
                {isDark ? <Sun size={18} strokeWidth={2.2} aria-hidden="true" /> : <Moon size={18} strokeWidth={2.2} aria-hidden="true" />}
              </button>

                  {/* Mobile Menu Toggle */}
          <button
                  type="button"
                  className="mobile-menu-toggle"
                  onClick={() => setMenuOpen((previous) => !previous)}
                  aria-label={menuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={menuOpen}
                  aria-controls="main-navigation"
                >
                {menuOpen ? (
                  <X size={24} />
                ) : (
                  <Menu size={24} />
                )}
              </button>
            </div>
          </div>
      </header>
    );
  }

  export default Header;
