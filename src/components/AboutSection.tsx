import shopInterior from "@/assets/shop-interior.png";

const AboutSection = () => {
  return (
    <section id="about" style={{ background: "#008080", padding: "16px" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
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
              About Royal Breeze — Our Story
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

          {/* Content */}
          <div style={{ padding: "16px", display: "flex", gap: "16px", flexWrap: "wrap" }}>
            {/* Left: image */}
            <div style={{ flex: "1 1 260px" }}>
              <div style={{
                borderTop: "2px solid #808080",
                borderLeft: "2px solid #808080",
                borderBottom: "2px solid #ffffff",
                borderRight: "2px solid #ffffff",
                marginBottom: "10px",
                overflow: "hidden",
                height: 220,
              }}>
                <img
                  src={shopInterior}
                  alt="Inside Royal Breeze"
                  loading="lazy"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>

              {/* Stats panel as Windows properties dialog */}
              <div style={{
                background: "#c0c0c0",
                borderTop: "2px solid #ffffff",
                borderLeft: "2px solid #ffffff",
                borderBottom: "2px solid #404040",
                borderRight: "2px solid #404040",
                boxShadow: "1px 1px 0px #000000",
              }}>
                <div style={{
                  background: "linear-gradient(to right, #000080, #1084d0)",
                  padding: "2px 6px",
                  color: "#ffffff",
                  fontWeight: "bold",
                  fontSize: "10px",
                  fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                }}>
                  Properties
                </div>
                <div style={{ padding: "8px" }}>
                  {[
                    { key: "Menu Items", val: "50+" },
                    { key: "Customers", val: "1000+" },
                    { key: "Preparation", val: "Fresh Daily" },
                    { key: "Rating", val: "4.7 / 5" },
                  ].map(({ key, val }) => (
                    <div key={key} style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "11px",
                      fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                      padding: "3px 0",
                      borderBottom: "1px dotted #a0a0a0",
                    }}>
                      <span style={{ color: "#000080", fontWeight: "bold" }}>{key}:</span>
                      <span style={{ color: "#000000" }}>{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: text content */}
            <div style={{ flex: "2 1 280px" }}>
              <div
                style={{
                  fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
                  fontSize: "16px",
                  fontWeight: "bold",
                  color: "#000080",
                  marginBottom: "4px",
                }}
              >
                About Royal Breeze
              </div>
              <div style={{
                width: "80px",
                height: "2px",
                background: "#c8a800",
                marginBottom: "12px",
              }} />

              {[
                "Nestled in the heart of Kuthambakkam, Tamil Nadu, Royal Breeze is more than just a cafe — it's a destination for food lovers who appreciate quality, freshness, and flavor.",
                "From our signature masala chai and freshly squeezed juices to our crispy shawarma wraps and gourmet burgers, every item is crafted with love using the finest ingredients.",
                "Our vibrant fruit displays and warm, inviting atmosphere make every visit a delightful experience. Whether you're craving a quick snack or a refreshing drink, Royal Breeze is your perfect stop.",
              ].map((para, i) => (
                <div key={i} style={{
                  background: "#ffffff",
                  borderTop: "1px solid #808080",
                  borderLeft: "1px solid #808080",
                  borderBottom: "1px solid #ffffff",
                  borderRight: "1px solid #ffffff",
                  padding: "6px 8px",
                  fontSize: "11px",
                  fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                  lineHeight: 1.6,
                  color: "#000000",
                  marginBottom: "6px",
                }}>
                  {para}
                </div>
              ))}

              <div style={{ display: "flex", gap: "8px", marginTop: "12px", flexWrap: "wrap" }}>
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
                    fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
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
                    fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                    cursor: "pointer",
                    textDecoration: "none",
                    color: "#000000",
                    display: "inline-block",
                  }}
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>

          {/* Status bar */}
          <div style={{
            background: "#c0c0c0",
            borderTop: "1px solid #808080",
            padding: "2px 6px",
            fontSize: "10px",
            fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
            display: "flex",
            gap: "12px",
          }}>
            <span>Royal Breeze</span>
            <span>Kuthambakkam, Tamil Nadu</span>
            <span style={{ marginLeft: "auto" }}>Est. 2020</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
