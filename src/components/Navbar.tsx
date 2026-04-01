import { useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Drinks", href: "#drinks" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header style={{ position: "sticky", top: 0, zIndex: 50 }}>
      {/* Title bar style top strip */}
      <div
        style={{
          background: "linear-gradient(to right, #000080, #1084d0)",
          padding: "3px 8px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "2px solid #0000a0",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          {/* Window icon placeholder */}
          <div
            style={{
              width: 16,
              height: 16,
              background: "#ffff00",
              border: "1px solid #c0a000",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "9px",
              fontWeight: "bold",
              color: "#000080",
              flexShrink: 0,
            }}
          >
            R
          </div>
          <span
            style={{
              color: "#ffffff",
              fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
              fontWeight: "bold",
              fontSize: "11px",
            }}
          >
            Royal Breeze — Bakery &amp; Cafe | Kuthambakkam
          </span>
        </div>
        {/* Window control buttons */}
        <div style={{ display: "flex", gap: "2px" }}>
          {["_", "□", "×"].map((c, i) => (
            <button
              key={i}
              aria-label={["Minimize", "Maximize", "Close"][i]}
              style={{
                width: 16,
                height: 14,
                background: "#c0c0c0",
                border: "none",
                borderTop: "1px solid #ffffff",
                borderLeft: "1px solid #ffffff",
                borderBottom: "1px solid #808080",
                borderRight: "1px solid #808080",
                fontSize: "9px",
                fontWeight: "bold",
                cursor: "pointer",
                lineHeight: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#000000",
                padding: 0,
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Menu bar */}
      <nav
        style={{
          background: "#c0c0c0",
          borderBottom: "1px solid #808080",
          display: "flex",
          alignItems: "center",
          padding: "2px 4px",
          flexWrap: "wrap",
          gap: "2px",
        }}
      >
        {/* Brand */}
        <span
          style={{
            fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
            fontWeight: "bold",
            fontSize: "11px",
            color: "#000080",
            marginRight: "12px",
            paddingRight: "12px",
            borderRight: "1px solid #808080",
          }}
        >
          <span style={{ color: "#c8a800" }}>Royal</span> Breeze
        </span>

        {/* Desktop nav links as menu items */}
        <ul
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0",
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onMouseEnter={() => setActiveMenu(link.href)}
                onMouseLeave={() => setActiveMenu(null)}
                style={{
                  display: "block",
                  padding: "3px 10px",
                  fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
                  fontSize: "11px",
                  color: activeMenu === link.href ? "#ffffff" : "#000000",
                  backgroundColor: activeMenu === link.href ? "#000080" : "transparent",
                  textDecoration: "none",
                  cursor: "pointer",
                  userSelect: "none",
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden"
          aria-label="Toggle mobile menu"
          style={{
            marginLeft: "auto",
            background: "#c0c0c0",
            borderTop: "2px solid #ffffff",
            borderLeft: "2px solid #ffffff",
            borderBottom: "2px solid #808080",
            borderRight: "2px solid #808080",
            padding: "2px 8px",
            fontSize: "11px",
            cursor: "pointer",
            fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
          }}
        >
          {mobileOpen ? "Close" : "Menu ▼"}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div
          style={{
            background: "#c0c0c0",
            borderBottom: "2px solid #808080",
            borderLeft: "1px solid #808080",
            borderRight: "1px solid #808080",
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              style={{
                display: "block",
                padding: "6px 16px",
                fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
                fontSize: "11px",
                color: "#000000",
                textDecoration: "none",
                borderBottom: "1px solid #d4d0c8",
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}

      {/* Address bar */}
      <div
        style={{
          background: "#c0c0c0",
          borderBottom: "1px solid #808080",
          display: "flex",
          alignItems: "center",
          padding: "2px 6px",
          gap: "6px",
        }}
      >
        <span
          style={{
            fontSize: "11px",
            fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
            color: "#000000",
            flexShrink: 0,
          }}
        >
          Address:
        </span>
        <div
          style={{
            flex: 1,
            background: "#ffffff",
            borderTop: "2px solid #808080",
            borderLeft: "2px solid #808080",
            borderBottom: "2px solid #ffffff",
            borderRight: "2px solid #ffffff",
            padding: "1px 6px",
            fontSize: "11px",
            fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
            color: "#000080",
          }}
        >
          C:\RoyalBreeze\Welcome.htm
        </div>
        <button
          style={{
            background: "#c0c0c0",
            borderTop: "2px solid #ffffff",
            borderLeft: "2px solid #ffffff",
            borderBottom: "2px solid #808080",
            borderRight: "2px solid #808080",
            padding: "1px 10px",
            fontSize: "11px",
            cursor: "pointer",
            fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
          }}
        >
          Go
        </button>
      </div>
    </header>
  );
};

export default Navbar;
