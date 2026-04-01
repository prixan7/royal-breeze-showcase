import { useState, useEffect } from "react";
import shopExterior from "@/assets/shop-exterior.png";

const HeroSection = () => {
  const [dots, setDots] = useState("...");
  const [loadingValue, setLoadingValue] = useState(0);

  useEffect(() => {
    const dotTimer = setInterval(() => {
      setDots((d) => (d.length >= 3 ? "." : d + "."));
    }, 500);
    const loadTimer = setInterval(() => {
      setLoadingValue((v) => (v >= 100 ? 100 : v + 2));
    }, 40);
    return () => {
      clearInterval(dotTimer);
      clearInterval(loadTimer);
    };
  }, []);

  return (
    <section id="home" style={{ background: "#008080", padding: "16px" }}>
      {/* Main hero window */}
      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          background: "#c0c0c0",
          borderTop: "2px solid #ffffff",
          borderLeft: "2px solid #ffffff",
          borderBottom: "2px solid #404040",
          borderRight: "2px solid #404040",
          boxShadow: "2px 2px 0px #000000",
        }}
      >
        {/* Title bar */}
        <div
          style={{
            background: "linear-gradient(to right, #000080, #1084d0)",
            padding: "3px 6px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <div
              style={{
                width: 14,
                height: 14,
                background: "#ffff00",
                border: "1px solid #c0a000",
                fontSize: "8px",
                fontWeight: "bold",
                color: "#000080",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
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
              Welcome.htm — Royal Breeze Official Website
            </span>
          </div>
          <div style={{ display: "flex", gap: "2px" }}>
            {["_", "□", "×"].map((c, i) => (
              <button
                key={i}
                aria-label={["Minimize", "Maximize", "Close"][i]}
                style={{
                  width: 16,
                  height: 14,
                  background: "#c0c0c0",
                  borderTop: "1px solid #ffffff",
                  borderLeft: "1px solid #ffffff",
                  borderBottom: "1px solid #808080",
                  borderRight: "1px solid #808080",
                  border: "none",
                  fontSize: "9px",
                  fontWeight: "bold",
                  cursor: "pointer",
                  padding: 0,
                  color: "#000000",
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Content area */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0" }}>
          {/* Left pane */}
          <div
            style={{
              flex: "1 1 280px",
              padding: "16px",
              borderRight: "1px solid #808080",
            }}
          >
            {/* Shop image with sunken border */}
            <div
              style={{
                borderTop: "2px solid #808080",
                borderLeft: "2px solid #808080",
                borderBottom: "2px solid #ffffff",
                borderRight: "2px solid #ffffff",
                marginBottom: "12px",
                overflow: "hidden",
                height: 200,
              }}
            >
              <img
                src={shopExterior}
                alt="Royal Breeze storefront"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>

            {/* Stats panel */}
            <div
              style={{
                background: "#c0c0c0",
                borderTop: "1px solid #808080",
                borderLeft: "1px solid #808080",
                borderBottom: "1px solid #ffffff",
                borderRight: "1px solid #ffffff",
                padding: "8px",
              }}
            >
              <div
                style={{
                  background: "linear-gradient(to right, #000080, #1084d0)",
                  color: "#ffffff",
                  padding: "2px 6px",
                  fontSize: "10px",
                  fontWeight: "bold",
                  fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
                  marginBottom: "8px",
                }}
              >
                Shop Info
              </div>
              {[
                { label: "Rating", value: "★★★★☆ (4.7/5)" },
                { label: "Location", value: "Kuthambakkam, TN" },
                { label: "Hours", value: "9 AM – 11 PM Daily" },
                { label: "Status", value: "OPEN NOW" },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "11px",
                    fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
                    padding: "2px 0",
                    borderBottom: "1px dotted #808080",
                  }}
                >
                  <span style={{ color: "#000080", fontWeight: "bold" }}>{label}:</span>
                  <span style={{ color: value === "OPEN NOW" ? "#008000" : "#000000", fontWeight: value === "OPEN NOW" ? "bold" : "normal" }}>
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right pane: main content */}
          <div style={{ flex: "2 1 320px", padding: "16px" }}>
            {/* Marquee */}
            <div
              style={{
                background: "#000080",
                color: "#ffff00",
                fontFamily: "'Courier New', monospace",
                fontSize: "11px",
                padding: "3px 0",
                overflow: "hidden",
                marginBottom: "12px",
                borderTop: "1px solid #0000a0",
                borderBottom: "1px solid #000060",
              }}
            >
              <marquee scrollamount="3">
                *** WELCOME TO ROYAL BREEZE *** Best Tea, Juice, Burger, Shawarma &amp; Mocktails in Kuthambakkam ***
                Fresh daily specials available! *** Now serving 1000+ happy customers! ***
              </marquee>
            </div>

            {/* Main heading as dialog */}
            <div
              style={{
                background: "#c0c0c0",
                borderTop: "2px solid #ffffff",
                borderLeft: "2px solid #ffffff",
                borderBottom: "2px solid #404040",
                borderRight: "2px solid #404040",
                marginBottom: "12px",
                boxShadow: "1px 1px 0px #000000",
              }}
            >
              <div
                style={{
                  background: "linear-gradient(to right, #000080, #1084d0)",
                  padding: "3px 6px",
                  color: "#ffffff",
                  fontWeight: "bold",
                  fontSize: "11px",
                  fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <span style={{ fontSize: "12px" }}>ℹ</span> About Royal Breeze
              </div>
              <div style={{ padding: "14px 16px" }}>
                <div
                  style={{
                    fontSize: "24px",
                    fontWeight: "bold",
                    color: "#000080",
                    fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
                    marginBottom: "4px",
                    lineHeight: 1.2,
                  }}
                >
                  ROYAL <span style={{ color: "#c8a800" }}>BREEZE</span>
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "#000080",
                    fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
                    marginBottom: "12px",
                    letterSpacing: "0.05em",
                  }}
                >
                  Tea • Juice • Burger • Mocktails • Shawarma
                </div>
                <p
                  style={{
                    fontSize: "11px",
                    fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
                    color: "#000000",
                    lineHeight: 1.6,
                    marginBottom: "12px",
                  }}
                >
                  Your favorite destination for fresh juices, snacks, burgers,
                  and the best chai in Kuthambakkam, Tamil Nadu.
                </p>

                {/* Loading bar */}
                <div style={{ marginBottom: "12px" }}>
                  <div
                    style={{
                      fontSize: "10px",
                      fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                      marginBottom: "3px",
                      color: "#000080",
                    }}
                  >
                    Loading deliciousness{dots}
                  </div>
                  <div
                    style={{
                      background: "#c0c0c0",
                      borderTop: "2px solid #808080",
                      borderLeft: "2px solid #808080",
                      borderBottom: "2px solid #ffffff",
                      borderRight: "2px solid #ffffff",
                      height: "16px",
                      padding: "2px",
                    }}
                  >
                    <div
                      style={{
                        background: "#000080",
                        height: "100%",
                        width: `${loadingValue}%`,
                        transition: "width 0.1s linear",
                        display: "flex",
                        alignItems: "center",
                        paddingLeft: "4px",
                      }}
                    />
                  </div>
                </div>

                {/* CTA buttons */}
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <a
                    href="#menu"
                    style={{
                      background: "#c0c0c0",
                      borderTop: "2px solid #ffffff",
                      borderLeft: "2px solid #ffffff",
                      borderBottom: "2px solid #808080",
                      borderRight: "2px solid #808080",
                      padding: "4px 14px",
                      fontSize: "11px",
                      fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
                      cursor: "pointer",
                      textDecoration: "none",
                      color: "#000000",
                      display: "inline-block",
                      outline: "2px solid #000080",
                    }}
                  >
                    View Menu
                  </a>
                  <a
                    href="#contact"
                    style={{
                      background: "#c0c0c0",
                      borderTop: "2px solid #ffffff",
                      borderLeft: "2px solid #ffffff",
                      borderBottom: "2px solid #808080",
                      borderRight: "2px solid #808080",
                      padding: "4px 14px",
                      fontSize: "11px",
                      fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
                      cursor: "pointer",
                      textDecoration: "none",
                      color: "#000000",
                      display: "inline-block",
                    }}
                  >
                    Visit Us
                  </a>
                  <a
                    href="#about"
                    style={{
                      background: "#c0c0c0",
                      borderTop: "2px solid #ffffff",
                      borderLeft: "2px solid #ffffff",
                      borderBottom: "2px solid #808080",
                      borderRight: "2px solid #808080",
                      padding: "4px 14px",
                      fontSize: "11px",
                      fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
                      cursor: "pointer",
                      textDecoration: "none",
                      color: "#000000",
                      display: "inline-block",
                    }}
                  >
                    About Us
                  </a>
                </div>
              </div>
            </div>

            {/* Specials row */}
            <div
              style={{
                display: "flex",
                gap: "8px",
                flexWrap: "wrap",
              }}
            >
              {["Masala Chai ₹30", "Shawarma ₹120", "Burger ₹150", "Fresh Juice ₹60"].map((item) => (
                <div
                  key={item}
                  style={{
                    background: "#c0c0c0",
                    borderTop: "1px solid #ffffff",
                    borderLeft: "1px solid #ffffff",
                    borderBottom: "1px solid #808080",
                    borderRight: "1px solid #808080",
                    padding: "3px 10px",
                    fontSize: "10px",
                    fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
                    color: "#000080",
                    cursor: "default",
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Status bar */}
        <div
          style={{
            background: "#c0c0c0",
            borderTop: "1px solid #808080",
            display: "flex",
            alignItems: "center",
            padding: "2px 6px",
            gap: "12px",
          }}
        >
          <div
            style={{
              borderTop: "1px solid #808080",
              borderLeft: "1px solid #808080",
              borderBottom: "1px solid #ffffff",
              borderRight: "1px solid #ffffff",
              padding: "1px 8px",
              fontSize: "10px",
              fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
            }}
          >
            Done
          </div>
          <div
            style={{
              borderTop: "1px solid #808080",
              borderLeft: "1px solid #808080",
              borderBottom: "1px solid #ffffff",
              borderRight: "1px solid #ffffff",
              padding: "1px 8px",
              fontSize: "10px",
              fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
            }}
          >
            Internet zone
          </div>
          <div
            style={{
              marginLeft: "auto",
              borderTop: "1px solid #808080",
              borderLeft: "1px solid #808080",
              borderBottom: "1px solid #ffffff",
              borderRight: "1px solid #ffffff",
              padding: "1px 8px",
              fontSize: "10px",
              fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
            }}
          >
            Kuthambakkam, TN — Best Cafe 2026
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
