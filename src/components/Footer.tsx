const Footer = () => (
  <footer style={{ background: "#008080", padding: "16px" }}>
    <div style={{ maxWidth: 960, margin: "0 auto" }}>
      {/* Taskbar-style footer */}
      <div style={{
        background: "#c0c0c0",
        borderTop: "2px solid #ffffff",
        borderLeft: "2px solid #ffffff",
        borderBottom: "2px solid #404040",
        borderRight: "2px solid #404040",
        boxShadow: "2px 2px 0px #000000",
      }}>
        {/* Title bar */}
        <div style={{
          background: "linear-gradient(to right, #000080, #1084d0)",
          padding: "3px 6px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
          <span style={{
            color: "#ffffff",
            fontWeight: "bold",
            fontSize: "11px",
            fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
          }}>
            Royal Breeze — Bakery &amp; Cafe
          </span>
          <div style={{ display: "flex", gap: "2px" }}>
            {["_", "□", "×"].map((c, i) => (
              <button key={i} aria-label={["Minimize", "Maximize", "Close"][i]}
                style={{
                  width: 16, height: 14, background: "#c0c0c0", border: "none",
                  borderTop: "1px solid #ffffff", borderLeft: "1px solid #ffffff",
                  borderBottom: "1px solid #808080", borderRight: "1px solid #808080",
                  fontSize: "9px", fontWeight: "bold", cursor: "pointer", padding: 0, color: "#000000",
                }}>{c}</button>
            ))}
          </div>
        </div>

        {/* Footer content */}
        <div style={{ padding: "12px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {/* Brand */}
          <div style={{ flex: "1 1 180px" }}>
            <div style={{
              background: "linear-gradient(to right, #000080, #1084d0)",
              padding: "3px 8px",
              marginBottom: "8px",
              fontSize: "11px",
              fontWeight: "bold",
              fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
              color: "#ffffff",
            }}>
              <span style={{ color: "#ffff00" }}>Royal</span> Breeze
            </div>
            <p style={{
              fontSize: "10px",
              fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
              color: "#000000",
              lineHeight: 1.5,
              marginBottom: "8px",
            }}>
              Your favorite destination for fresh juices, snacks, burgers, and the best chai in Kuthambakkam.
            </p>
            {/* Social as win-buttons */}
            <div style={{ display: "flex", gap: "4px" }}>
              {["IG", "FB", "TW"].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  style={{
                    background: "#c0c0c0",
                    borderTop: "2px solid #ffffff",
                    borderLeft: "2px solid #ffffff",
                    borderBottom: "2px solid #808080",
                    borderRight: "2px solid #808080",
                    padding: "2px 8px",
                    fontSize: "10px",
                    fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                    cursor: "pointer",
                    textDecoration: "none",
                    color: "#000000",
                    display: "inline-block",
                  }}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div style={{
            width: "1px",
            background: "#808080",
            alignSelf: "stretch",
            margin: "0 4px",
          }} />

          {/* Quick Links */}
          <div style={{ flex: "1 1 140px" }}>
            <div style={{
              background: "linear-gradient(to right, #000080, #1084d0)",
              padding: "3px 8px",
              marginBottom: "8px",
              fontSize: "11px",
              fontWeight: "bold",
              fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
              color: "#ffffff",
            }}>
              Quick Links
            </div>
            <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {["Home", "Menu", "Gallery", "About", "Contact"].map((link) => (
                <li key={link} style={{ marginBottom: "2px" }}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    style={{
                      fontSize: "11px",
                      fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                      color: "#000080",
                      textDecoration: "underline",
                      cursor: "pointer",
                    }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Divider */}
          <div style={{
            width: "1px",
            background: "#808080",
            alignSelf: "stretch",
            margin: "0 4px",
          }} />

          {/* Visit Us */}
          <div style={{ flex: "1 1 180px" }}>
            <div style={{
              background: "linear-gradient(to right, #000080, #1084d0)",
              padding: "3px 8px",
              marginBottom: "8px",
              fontSize: "11px",
              fontWeight: "bold",
              fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
              color: "#ffffff",
            }}>
              Visit Us
            </div>
            <div style={{
              background: "#ffffff",
              borderTop: "1px solid #808080",
              borderLeft: "1px solid #808080",
              borderBottom: "1px solid #ffffff",
              borderRight: "1px solid #ffffff",
              padding: "6px 8px",
              fontSize: "10px",
              fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
              lineHeight: 1.7,
              color: "#000000",
            }}>
              <div>Kuthambakkam, Chennai, Tamil Nadu</div>
              <div>Mon – Sun: 9:00 AM – 11:00 PM</div>
              <div>Phone: +91 98765 43210</div>
            </div>
          </div>
        </div>

        {/* Taskbar */}
        <div style={{
          background: "#c0c0c0",
          borderTop: "2px solid #ffffff",
          padding: "4px 8px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "8px",
          flexWrap: "wrap",
        }}>
          {/* Start button */}
          <button
            style={{
              background: "#c0c0c0",
              borderTop: "2px solid #ffffff",
              borderLeft: "2px solid #ffffff",
              borderBottom: "2px solid #808080",
              borderRight: "2px solid #808080",
              padding: "2px 10px",
              fontSize: "11px",
              fontWeight: "bold",
              fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            <span style={{ fontSize: "10px" }}>▶</span> Start
          </button>

          {/* App icons */}
          <div style={{ display: "flex", gap: "4px", flex: 1, flexWrap: "wrap" }}>
            {["Menu", "Drinks", "Gallery", "Contact"].map((app) => (
              <a
                key={app}
                href={`#${app.toLowerCase()}`}
                style={{
                  background: "#c0c0c0",
                  borderTop: "1px solid #d4d0c8",
                  borderLeft: "1px solid #d4d0c8",
                  borderBottom: "1px solid #808080",
                  borderRight: "1px solid #808080",
                  padding: "2px 10px",
                  fontSize: "10px",
                  fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                  cursor: "pointer",
                  textDecoration: "none",
                  color: "#000000",
                  display: "inline-block",
                }}
              >
                {app}
              </a>
            ))}
          </div>

          {/* Clock */}
          <div style={{
            borderTop: "1px solid #808080",
            borderLeft: "1px solid #808080",
            borderBottom: "1px solid #ffffff",
            borderRight: "1px solid #ffffff",
            padding: "2px 8px",
            fontSize: "10px",
            fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
          }}>
            © 2026 Royal Breeze
          </div>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
