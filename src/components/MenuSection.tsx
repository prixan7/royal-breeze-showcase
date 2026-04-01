import menuShawarma from "@/assets/menu-shawarma.jpg";
import menuBurger from "@/assets/menu-burger.jpg";
import menuTea from "@/assets/menu-tea.jpg";

const menuItems = [
  { name: "Chicken Shawarma", desc: "Crispy golden wrap with fresh veggies & special sauce", price: "₹120", img: menuShawarma, tag: "Best Seller" },
  { name: "Classic Cheese Burger", desc: "Juicy patty with melted cheese, lettuce & tomato", price: "₹150", img: menuBurger, tag: "Popular" },
  { name: "Masala Chai", desc: "Traditional spiced tea with cardamom & cinnamon", price: "₹30", img: menuTea, tag: "Signature" },
];

const winWindow = {
  background: "#c0c0c0",
  borderTop: "2px solid #ffffff",
  borderLeft: "2px solid #ffffff",
  borderBottom: "2px solid #404040",
  borderRight: "2px solid #404040",
  boxShadow: "2px 2px 0px #000000",
};

const winTitlebar = {
  background: "linear-gradient(to right, #000080, #1084d0)",
  padding: "3px 6px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  color: "#ffffff",
  fontWeight: "bold" as const,
  fontSize: "11px",
  fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
};

const MenuSection = () => {
  return (
    <section id="menu" style={{ background: "#008080", padding: "16px" }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        {/* Section window */}
        <div style={winWindow}>
          {/* Title bar */}
          <div style={winTitlebar}>
            <span>Featured Menu — Our Specialties</span>
            <div style={{ display: "flex", gap: "2px" }}>
              {["_", "□", "×"].map((c, i) => (
                <button key={i} aria-label={["Minimize", "Maximize", "Close"][i]}
                  style={{
                    width: 16, height: 14, background: "#c0c0c0",
                    borderTop: "1px solid #ffffff", borderLeft: "1px solid #ffffff",
                    borderBottom: "1px solid #808080", borderRight: "1px solid #808080",
                    border: "none", fontSize: "9px", fontWeight: "bold",
                    cursor: "pointer", padding: 0, color: "#000000",
                  }}>{c}</button>
              ))}
            </div>
          </div>

          {/* Menu bar */}
          <div style={{ background: "#c0c0c0", borderBottom: "1px solid #808080", display: "flex", padding: "2px 4px", gap: "2px" }}>
            {["File", "Edit", "View", "Order"].map((m) => (
              <span key={m}
                style={{
                  padding: "2px 8px", fontSize: "11px",
                  fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
                  cursor: "pointer",
                }}
              >{m}</span>
            ))}
          </div>

          {/* Content */}
          <div style={{ padding: "12px" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "12px",
              }}
            >
              {menuItems.map((item) => (
                <div
                  key={item.name}
                  style={{
                    background: "#c0c0c0",
                    borderTop: "2px solid #ffffff",
                    borderLeft: "2px solid #ffffff",
                    borderBottom: "2px solid #404040",
                    borderRight: "2px solid #404040",
                    boxShadow: "1px 1px 0px #000000",
                  }}
                >
                  {/* Card title bar */}
                  <div style={{
                    background: "linear-gradient(to right, #000080, #1084d0)",
                    padding: "2px 6px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}>
                    <span style={{ color: "#ffffff", fontSize: "10px", fontWeight: "bold", fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif" }}>
                      {item.name}
                    </span>
                    <span style={{
                      background: "#ffff00",
                      color: "#000080",
                      fontSize: "9px",
                      fontWeight: "bold",
                      padding: "0px 4px",
                      fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                    }}>
                      {item.tag}
                    </span>
                  </div>

                  {/* Image with sunken border */}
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

                  {/* Info */}
                  <div style={{ padding: "4px 8px 8px" }}>
                    <p style={{
                      fontSize: "11px",
                      fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
                      color: "#000000",
                      marginBottom: "8px",
                      lineHeight: 1.5,
                    }}>
                      {item.desc}
                    </p>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span style={{
                        fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
                        fontWeight: "bold",
                        fontSize: "13px",
                        color: "#000080",
                      }}>
                        {item.price}
                      </span>
                      <button style={{
                        background: "#c0c0c0",
                        borderTop: "2px solid #ffffff",
                        borderLeft: "2px solid #ffffff",
                        borderBottom: "2px solid #808080",
                        borderRight: "2px solid #808080",
                        padding: "3px 12px",
                        fontSize: "11px",
                        fontFamily: "'MS Sans Serif', 'Segoe UI', Tahoma, Arial, sans-serif",
                        cursor: "pointer",
                      }}>
                        Order Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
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
            <span>3 object(s)</span>
            <span>All prices inclusive</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
