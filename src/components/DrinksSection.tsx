import milkshake from "@/assets/menu-milkshake.jpg";
import mocktail from "@/assets/menu-mocktail.jpg";
import juice from "@/assets/menu-juice.jpg";

const drinks = [
  { name: "Fruit Milkshake", desc: "Creamy blend of seasonal fruits with whipped cream", price: "₹100", img: milkshake },
  { name: "Sunset Mocktail", desc: "Vibrant layered mocktail with mint & citrus", price: "₹80", img: mocktail },
  { name: "Fresh Orange Juice", desc: "Freshly squeezed with no added sugar", price: "₹60", img: juice },
];

const DrinksSection = () => {
  return (
    <section id="drinks" style={{ background: "#008080", padding: "16px" }}>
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
            color: "#ffffff",
            fontWeight: "bold",
            fontSize: "11px",
            fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
          }}>
            <span>Best Selling Drinks — Refreshing &amp; Chilled</span>
            <div style={{ display: "flex", gap: "2px" }}>
              {["_", "□", "×"].map((c, i) => (
                <button key={i} aria-label={["Minimize", "Maximize", "Close"][i]}
                  style={{
                    width: 16, height: 14, background: "#c0c0c0",
                    border: "none",
                    borderTop: "1px solid #ffffff", borderLeft: "1px solid #ffffff",
                    borderBottom: "1px solid #808080", borderRight: "1px solid #808080",
                    fontSize: "9px", fontWeight: "bold",
                    cursor: "pointer", padding: 0, color: "#000000",
                  }}>{c}</button>
              ))}
            </div>
          </div>

          {/* Toolbar */}
          <div style={{
            background: "#c0c0c0",
            borderBottom: "1px solid #808080",
            padding: "3px 8px",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}>
            <span style={{
              fontSize: "10px",
              fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
              color: "#000080",
              fontWeight: "bold",
            }}>
              ◄ Drinks Menu — Fresh Daily ►
            </span>
          </div>

          {/* Drinks grid */}
          <div style={{ padding: "12px" }}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "12px",
            }}>
              {drinks.map((item) => (
                <div key={item.name} style={{
                  background: "#c0c0c0",
                  borderTop: "2px solid #ffffff",
                  borderLeft: "2px solid #ffffff",
                  borderBottom: "2px solid #404040",
                  borderRight: "2px solid #404040",
                  boxShadow: "1px 1px 0px #000000",
                }}>
                  {/* Card titlebar */}
                  <div style={{
                    background: "linear-gradient(to right, #000080, #1084d0)",
                    padding: "2px 6px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}>
                    <span style={{
                      color: "#ffffff",
                      fontSize: "10px",
                      fontWeight: "bold",
                      fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
                    }}>{item.name}</span>
                    <span style={{
                      background: "#008000",
                      color: "#ffffff",
                      fontSize: "9px",
                      padding: "0 4px",
                      fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                    }}>Fresh Daily</span>
                  </div>

                  {/* Image */}
                  <div style={{
                    borderTop: "2px solid #808080",
                    borderLeft: "2px solid #808080",
                    borderBottom: "2px solid #ffffff",
                    borderRight: "2px solid #ffffff",
                    margin: "8px",
                    height: 180,
                    overflow: "hidden",
                  }}>
                    <img
                      src={item.img}
                      alt={item.name}
                      loading="lazy"
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    />
                  </div>

                  {/* Details */}
                  <div style={{ padding: "4px 8px 8px" }}>
                    <p style={{
                      fontSize: "11px",
                      fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
                      color: "#000000",
                      marginBottom: "8px",
                      lineHeight: 1.5,
                    }}>{item.desc}</p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{
                        fontWeight: "bold",
                        fontSize: "13px",
                        color: "#000080",
                        fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                      }}>{item.price}</span>
                      <button style={{
                        background: "#c0c0c0",
                        borderTop: "2px solid #ffffff",
                        borderLeft: "2px solid #ffffff",
                        borderBottom: "2px solid #808080",
                        borderRight: "2px solid #808080",
                        padding: "3px 12px",
                        fontSize: "11px",
                        fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                        cursor: "pointer",
                      }}>Order</button>
                    </div>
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
            <span>3 items</span>
            <span>Freshly prepared on order</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DrinksSection;
