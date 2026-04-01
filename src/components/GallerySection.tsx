import { useState } from "react";
import shopExterior from "@/assets/shop-exterior.png";
import shopInterior from "@/assets/shop-interior.png";
import menuBurger from "@/assets/menu-burger.jpg";
import menuShawarma from "@/assets/menu-shawarma.jpg";
import menuMilkshake from "@/assets/menu-milkshake.jpg";
import menuMocktail from "@/assets/menu-mocktail.jpg";

const images = [
  { src: shopExterior, alt: "Royal Breeze storefront" },
  { src: shopInterior, alt: "Fresh fruits counter" },
  { src: menuBurger, alt: "Gourmet burger" },
  { src: menuShawarma, alt: "Chicken shawarma" },
  { src: menuMilkshake, alt: "Fruit milkshake" },
  { src: menuMocktail, alt: "Colorful mocktails" },
];

const GallerySection = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <>
      <section id="gallery" style={{ background: "#008080", padding: "16px" }}>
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
                Our Gallery — Visual Tour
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

            {/* Toolbar */}
            <div style={{
              background: "#c0c0c0",
              borderBottom: "1px solid #808080",
              display: "flex",
              padding: "2px 4px",
              gap: "2px",
            }}>
              {["File", "View", "Favorites", "Help"].map((m) => (
                <span key={m} style={{
                  padding: "2px 8px",
                  fontSize: "11px",
                  fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                  cursor: "pointer",
                }}>{m}</span>
              ))}
              <span style={{
                marginLeft: "auto",
                fontSize: "10px",
                fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                padding: "2px 8px",
                color: "#808080",
              }}>
                {images.length} photo(s)
              </span>
            </div>

            {/* Grid */}
            <div style={{ padding: "12px" }}>
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
                gap: "8px",
              }}>
                {images.map((img, i) => (
                  <div
                    key={i}
                    onClick={() => setLightbox(i)}
                    title={`Click to view: ${img.alt}`}
                    style={{
                      cursor: "pointer",
                      background: "#c0c0c0",
                      borderTop: "2px solid #ffffff",
                      borderLeft: "2px solid #ffffff",
                      borderBottom: "2px solid #404040",
                      borderRight: "2px solid #404040",
                      padding: "4px",
                    }}
                  >
                    <div style={{
                      borderTop: "2px solid #808080",
                      borderLeft: "2px solid #808080",
                      borderBottom: "2px solid #ffffff",
                      borderRight: "2px solid #ffffff",
                      height: 130,
                      overflow: "hidden",
                    }}>
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                      />
                    </div>
                    <div style={{
                      fontSize: "10px",
                      fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                      color: "#000000",
                      padding: "3px 2px 0",
                      textOverflow: "ellipsis",
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                    }}>
                      {img.alt}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Status */}
            <div style={{
              background: "#c0c0c0",
              borderTop: "1px solid #808080",
              padding: "2px 6px",
              fontSize: "10px",
              fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
              display: "flex",
              gap: "12px",
            }}>
              <span>{images.length} object(s)</span>
              <span>Click any photo to enlarge</span>
            </div>
          </div>
        </div>
      </section>

      {/* Win2K dialog-style lightbox */}
      {lightbox !== null && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            background: "rgba(0,0,0,0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px",
          }}
          onClick={() => setLightbox(null)}
        >
          <div
            style={{
              background: "#c0c0c0",
              borderTop: "2px solid #ffffff",
              borderLeft: "2px solid #ffffff",
              borderBottom: "2px solid #404040",
              borderRight: "2px solid #404040",
              boxShadow: "4px 4px 0px #000000",
              maxWidth: "90vw",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Lightbox title bar */}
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
                fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
              }}>
                Image Viewer — {images[lightbox].alt}
              </span>
              <button
                onClick={() => setLightbox(null)}
                aria-label="Close"
                style={{
                  width: 16, height: 14, background: "#c0c0c0", border: "none",
                  borderTop: "1px solid #ffffff", borderLeft: "1px solid #ffffff",
                  borderBottom: "1px solid #808080", borderRight: "1px solid #808080",
                  fontSize: "9px", fontWeight: "bold", cursor: "pointer", padding: 0, color: "#000000",
                }}
              >
                ×
              </button>
            </div>

            {/* Image */}
            <div style={{ padding: "8px" }}>
              <div style={{
                borderTop: "2px solid #808080",
                borderLeft: "2px solid #808080",
                borderBottom: "2px solid #ffffff",
                borderRight: "2px solid #ffffff",
              }}>
                <img
                  src={images[lightbox].src}
                  alt={images[lightbox].alt}
                  style={{ display: "block", maxWidth: "80vw", maxHeight: "70vh", objectFit: "contain" }}
                />
              </div>
            </div>

            {/* Nav buttons */}
            <div style={{
              padding: "4px 8px 8px",
              display: "flex",
              justifyContent: "center",
              gap: "8px",
            }}>
              <button
                onClick={() => setLightbox((l) => (l! - 1 + images.length) % images.length)}
                style={{
                  background: "#c0c0c0",
                  borderTop: "2px solid #ffffff",
                  borderLeft: "2px solid #ffffff",
                  borderBottom: "2px solid #808080",
                  borderRight: "2px solid #808080",
                  padding: "3px 14px",
                  fontSize: "11px",
                  fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                  cursor: "pointer",
                }}
              >
                &lt; Back
              </button>
              <button
                onClick={() => setLightbox(null)}
                style={{
                  background: "#c0c0c0",
                  borderTop: "2px solid #ffffff",
                  borderLeft: "2px solid #ffffff",
                  borderBottom: "2px solid #808080",
                  borderRight: "2px solid #808080",
                  padding: "3px 14px",
                  fontSize: "11px",
                  fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                  cursor: "pointer",
                  outline: "2px solid #000080",
                }}
              >
                Close
              </button>
              <button
                onClick={() => setLightbox((l) => (l! + 1) % images.length)}
                style={{
                  background: "#c0c0c0",
                  borderTop: "2px solid #ffffff",
                  borderLeft: "2px solid #ffffff",
                  borderBottom: "2px solid #808080",
                  borderRight: "2px solid #808080",
                  padding: "3px 14px",
                  fontSize: "11px",
                  fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                  cursor: "pointer",
                }}
              >
                Next &gt;
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default GallerySection;
