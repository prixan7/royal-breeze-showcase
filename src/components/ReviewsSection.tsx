import { useState, useEffect } from "react";

const reviews = [
  { name: "Priya S.", text: "Best shawarma in Kuthambakkam! The milkshakes are heavenly too. Love the cozy ambiance.", rating: 5 },
  { name: "Ravi K.", text: "Amazing burgers and fresh juices. The staff is very friendly and the place is super clean.", rating: 5 },
  { name: "Anitha M.", text: "Royal Breeze is our family's go-to spot. Kids love the mocktails and the snacks are always fresh!", rating: 4 },
  { name: "Karthik R.", text: "The tea here is next level! Authentic masala chai with perfect spice balance. Highly recommend.", rating: 5 },
  { name: "Deepa V.", text: "Beautiful cafe with delicious food. The fruit display is so inviting. Great experience every time!", rating: 5 },
];

const ReviewsSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % reviews.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const r = reviews[current];

  return (
    <section id="reviews" style={{ background: "#008080", padding: "16px" }}>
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
              Customer Reviews — What People Say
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

          <div style={{ padding: "16px" }}>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              {/* Left: review list panel */}
              <div style={{
                flex: "1 1 180px",
                background: "#c0c0c0",
                borderTop: "2px solid #808080",
                borderLeft: "2px solid #808080",
                borderBottom: "2px solid #ffffff",
                borderRight: "2px solid #ffffff",
                minWidth: 160,
              }}>
                {reviews.map((rev, i) => (
                  <div
                    key={i}
                    onClick={() => setCurrent(i)}
                    style={{
                      padding: "5px 10px",
                      fontSize: "11px",
                      fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                      cursor: "pointer",
                      background: i === current ? "#000080" : "transparent",
                      color: i === current ? "#ffffff" : "#000000",
                      borderBottom: "1px solid #d4d0c8",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <span style={{
                      width: 18,
                      height: 18,
                      background: i === current ? "#ffffff" : "#c0c0c0",
                      borderTop: "1px solid #808080",
                      borderLeft: "1px solid #808080",
                      borderBottom: "1px solid #ffffff",
                      borderRight: "1px solid #ffffff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "9px",
                      fontWeight: "bold",
                      color: i === current ? "#000080" : "#000000",
                      flexShrink: 0,
                    }}>
                      {rev.name.charAt(0)}
                    </span>
                    {rev.name}
                  </div>
                ))}
              </div>

              {/* Right: review content */}
              <div style={{ flex: "3 1 300px" }}>
                {/* Review dialog box */}
                <div style={{
                  background: "#c0c0c0",
                  borderTop: "2px solid #ffffff",
                  borderLeft: "2px solid #ffffff",
                  borderBottom: "2px solid #404040",
                  borderRight: "2px solid #404040",
                  boxShadow: "1px 1px 0px #000000",
                  marginBottom: "12px",
                }}>
                  <div style={{
                    background: "linear-gradient(to right, #000080, #1084d0)",
                    padding: "2px 6px",
                    color: "#ffffff",
                    fontWeight: "bold",
                    fontSize: "10px",
                    fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}>
                    <span>★</span>
                    Review from {r.name}
                  </div>
                  <div style={{ padding: "12px" }}>
                    {/* Rating stars */}
                    <div style={{ marginBottom: "8px", display: "flex", gap: "2px" }}>
                      {[...Array(5)].map((_, i) => (
                        <span key={i} style={{
                          fontSize: "14px",
                          color: i < r.rating ? "#c8a800" : "#808080",
                        }}>★</span>
                      ))}
                      <span style={{
                        fontSize: "10px",
                        fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                        color: "#000080",
                        marginLeft: "6px",
                        alignSelf: "center",
                      }}>
                        ({r.rating}/5 stars)
                      </span>
                    </div>

                    {/* Review text in sunken box */}
                    <div style={{
                      background: "#ffffff",
                      borderTop: "2px solid #808080",
                      borderLeft: "2px solid #808080",
                      borderBottom: "2px solid #ffffff",
                      borderRight: "2px solid #ffffff",
                      padding: "8px",
                      fontSize: "11px",
                      fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                      lineHeight: 1.6,
                      color: "#000000",
                      minHeight: "60px",
                    }}>
                      &ldquo;{r.text}&rdquo;
                    </div>

                    <div style={{
                      marginTop: "8px",
                      fontSize: "10px",
                      fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                      color: "#808080",
                      fontStyle: "italic",
                    }}>
                      — {r.name}, Verified Customer
                    </div>
                  </div>
                </div>

                {/* Navigation buttons */}
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center" }}>
                  <button
                    onClick={() => setCurrent((c) => (c - 1 + reviews.length) % reviews.length)}
                    style={{
                      background: "#c0c0c0",
                      borderTop: "2px solid #ffffff",
                      borderLeft: "2px solid #ffffff",
                      borderBottom: "2px solid #808080",
                      borderRight: "2px solid #808080",
                      padding: "3px 12px",
                      fontSize: "11px",
                      fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                      cursor: "pointer",
                    }}
                  >
                    &lt; Prev
                  </button>
                  <span style={{
                    fontSize: "10px",
                    fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                    color: "#808080",
                  }}>
                    {current + 1} / {reviews.length}
                  </span>
                  <button
                    onClick={() => setCurrent((c) => (c + 1) % reviews.length)}
                    style={{
                      background: "#c0c0c0",
                      borderTop: "2px solid #ffffff",
                      borderLeft: "2px solid #ffffff",
                      borderBottom: "2px solid #808080",
                      borderRight: "2px solid #808080",
                      padding: "3px 12px",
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
            <span>{reviews.length} reviews</span>
            <span>Average: 4.8 / 5 stars</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
