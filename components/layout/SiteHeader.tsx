"use client";

import {
  useState,
  useRef,
  useEffect
} from "react";

import Link from "next/link";
import AnnouncementBar from "./AnnouncementBar";
import Image from "next/image";

import {
  ChevronDown,
  Search,
  Menu,
  X,
  ImageIcon
} from "lucide-react";

import { navigation } from "@/data/navigation";

function MenuPicture({
  src,
  label
}: {
  src: string;
  label: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className="mega-menu-picture">

      {!loaded && (
        <div className="mega-picture-placeholder">
          <ImageIcon size={32} strokeWidth={1.2} />
          <span>{label.toUpperCase()} IMAGE</span>
          <small>{src.split("/").pop()}</small>
        </div>
      )}

      {!failed && (
        <Image
          src={src}
          alt={label}
          fill
          sizes="460px"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          style={{
            objectFit: "cover",
            opacity: loaded ? 1 : 0
          }}
        />
      )}

    </div>
  );
}

export default function SiteHeader() {
  const [activeMenu, setActiveMenu] =
    useState<string | null>(null);

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const [searchOpen, setSearchOpen] =
    useState(false);

  const headerRef = useRef<HTMLElement>(null);

  const closeTimer = useRef<
    ReturnType<typeof setTimeout> | null
  >(null);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openMenu = (label: string) => {
    cancelClose();
    setSearchOpen(false);
    setActiveMenu(label);
  };

  const scheduleClose = () => {
    cancelClose();

    closeTimer.current = setTimeout(() => {
      setActiveMenu(null);
    }, 150);
  };

  const closeAll = () => {
    cancelClose();
    setActiveMenu(null);
    setMobileOpen(false);
    setSearchOpen(false);
  };

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveMenu(null);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };

    const handleOutside = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setActiveMenu(null);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.addEventListener("pointerdown", handleOutside);

    return () => {
      document.removeEventListener(
        "keydown",
        handleEscape
      );

      document.removeEventListener(
        "pointerdown",
        handleOutside
      );

      if (closeTimer.current) {
        clearTimeout(closeTimer.current);
      }
    };
  }, []);

  const selected = navigation.find(
    item => item.label === activeMenu
  );

  return (
    <header
      ref={headerRef}
      className="site-header mega-site-header"
      onMouseEnter={cancelClose}
      onMouseLeave={() => {
        if (!mobileOpen) scheduleClose();
      }}
      onBlur={event => {
        if (
          !event.currentTarget.contains(
            event.relatedTarget as Node
          )
        ) {
          setActiveMenu(null);
        }
      }}
    >
      <div className="header-inner container">

        <Link
          href="/"
          className="brand-logo"
          onClick={closeAll}
        >
          
        <Image
      src="/brand/birla-approved.webp"
      alt="Birla Open Minds International School BKT Campus"
      width={165}
      height={119}
      priority
      unoptimized
    />
        </Link>

        <div className="birla-nav-stack">
<nav
          className="mega-desktop-nav"
          aria-label="Main navigation"
        >
          {navigation.map((item, index) => (
            <div
              key={item.label}
              className="mega-nav-item"
            >
              {item.columns ? (
                <button
                  type="button"
                  className={`mega-nav-link ${
                    activeMenu === item.label
                      ? "is-active"
                      : ""
                  }`}
                  aria-expanded={
                    activeMenu === item.label
                  }
                  aria-controls={
                    activeMenu === item.label
                      ? "desktop-mega-menu"
                      : undefined
                  }
                  onMouseEnter={() =>
                    openMenu(item.label)
                  }
                  onClick={() =>
                    activeMenu === item.label
                      ? setActiveMenu(null)
                      : openMenu(item.label)
                  }
                  onKeyDown={event => {
                    if (event.key === "ArrowDown") {
                      event.preventDefault();
                      openMenu(item.label);

                      requestAnimationFrame(() => {
                        document.querySelector<
                          HTMLAnchorElement
                        >(
                          "#desktop-mega-menu a"
                        )?.focus();
                      });
                    }
                  }}
                >
                  {item.label}
                  <ChevronDown
                    size={14}
                    fill="currentColor"
                    strokeWidth={1.5}
                  />
                </button>
              ) : (
                <Link
                  href={item.href || "/"}
                  className="mega-nav-link"
                  onMouseEnter={() =>
                    setActiveMenu(null)
                  }
                  onClick={closeAll}
                  data-nav-index={index}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>
<AnnouncementBar />
</div>

<div className="header-actions">

          <Link
            href="/admission"
            className="admission-button"
            onMouseEnter={() =>
              setActiveMenu(null)
            }
            onClick={closeAll}
          >
            Admissions
          </Link>

          <button
            className="icon-button"
            aria-label="Toggle search"
            aria-expanded={searchOpen}
            onClick={() => {
              setActiveMenu(null);
              setMobileOpen(false);
              setSearchOpen(!searchOpen);
            }}
          >
            {searchOpen
              ? <X size={25} />
              : <Search size={25} strokeWidth={3} />
            }
          </button>

          <button
            className="icon-button mobile-menu-toggle"
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
            onClick={() => {
              setActiveMenu(null);
              setSearchOpen(false);
              setMobileOpen(!mobileOpen);
            }}
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>

        </div>
      </div>

      {selected?.columns && !mobileOpen && (
        <div
          id="desktop-mega-menu"
          className="desktop-mega-menu"
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
        >
          <div
            className="mega-menu-inner container"
            key={selected.label}
          >
            <MenuPicture
              src={selected.image || ""}
              label={selected.label}
            />

            <div className="mega-menu-columns">
              {selected.columns.map((column, index) => (
                <div
                  className="mega-menu-column"
                  key={index}
                >
                  {column.map(link => (
                    <Link
                      href={link.href}
                      key={link.href}
                      onClick={closeAll}
                    >
                      {link.label}

                      {link.isNew && (
                        <span className="mega-new-label">
                          New
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {mobileOpen && (
        <nav
          className="mega-mobile-nav"
          aria-label="Mobile navigation"
          data-lenis-prevent
        >
          {navigation.map(item => (
            <div key={item.label}>
              {item.columns ? (
                <>
                  <button
                    className="mobile-accordion-button"
                    aria-expanded={
                      activeMenu === item.label
                    }
                    onClick={() =>
                      setActiveMenu(
                        activeMenu === item.label
                          ? null
                          : item.label
                      )
                    }
                  >
                    {item.label}
                    <ChevronDown size={18} />
                  </button>

                  {activeMenu === item.label && (
                    <div className="mobile-menu-links">
                      {item.columns.flat().map(link => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={closeAll}
                        >
                          {link.label}

                          {link.isNew && (
                            <span className="mega-new-label">
                              New
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  className="mobile-accordion-button"
                  href={item.href || "/"}
                  onClick={closeAll}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>
      )}

      {searchOpen && (
        <div className="header-search">
          <form action="/search">
            <input
              name="q"
              type="search"
              placeholder="Search..."
              aria-label="Search website"
              required
            />
            <button type="submit">
              Search
            </button>
          </form>
        </div>
      )}
    </header>
  );
}

