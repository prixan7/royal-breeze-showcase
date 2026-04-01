import { useState } from "react";

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" style={{ background: "#008080", padding: "16px" }}>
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
              Contact Us — Get In Touch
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

          <div style={{ padding: "16px", display: "flex", gap: "16px", flexWrap: "wrap" }}>
            {/* Left: contact form */}
            <div style={{ flex: "2 1 300px" }}>
              {/* Form as dialog */}
              <div style={{
                background: "#c0c0c0",
                borderTop: "2px solid #ffffff",
                borderLeft: "2px solid #ffffff",
                borderBottom: "2px solid #404040",
                borderRight: "2px solid #404040",
                boxShadow: "1px 1px 0px #000000",
                marginBottom: "10px",
              }}>
                <div style={{
                  background: "linear-gradient(to right, #000080, #1084d0)",
                  padding: "2px 6px",
                  color: "#ffffff",
                  fontWeight: "bold",
                  fontSize: "10px",
                  fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                }}>
                  New Message
                </div>
                <form onSubmit={handleSubmit} style={{ padding: "10px" }}>
                  {/* Name + Email row */}
                  <div style={{ display: "flex", gap: "8px", marginBottom: "8px", flexWrap: "wrap" }}>
                    <div style={{ flex: "1 1 120px" }}>
                      <label style={{
                        display: "block",
                        fontSize: "11px",
                        fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                        marginBottom: "2px",
                        color: "#000000",
                      }}>
                        Your Name:
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Full name"
                        style={{
                          width: "100%",
                          background: "#ffffff",
                          borderTop: "2px solid #808080",
                          borderLeft: "2px solid #808080",
                          borderBottom: "2px solid #ffffff",
                          borderRight: "2px solid #ffffff",
                          padding: "3px 5px",
                          fontSize: "11px",
                          fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                          color: "#000000",
                          outline: "none",
                          boxSizing: "border-box",
                        }}
                      />
                    </div>
                    <div style={{ flex: "1 1 120px" }}>
                      <label style={{
                        display: "block",
                        fontSize: "11px",
                        fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                        marginBottom: "2px",
                        color: "#000000",
                      }}>
                        Email Address:
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        style={{
                          width: "100%",
                          background: "#ffffff",
                          borderTop: "2px solid #808080",
                          borderLeft: "2px solid #808080",
                          borderBottom: "2px solid #ffffff",
                          borderRight: "2px solid #ffffff",
                          padding: "3px 5px",
                          fontSize: "11px",
                          fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                          color: "#000000",
                          outline: "none",
                          boxSizing: "border-box",
                        }}
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div style={{ marginBottom: "8px" }}>
                    <label style={{
                      display: "block",
                      fontSize: "11px",
                      fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                      marginBottom: "2px",
                      color: "#000000",
                    }}>
                      Subject:
                    </label>
                    <input
                      type="text"
                      placeholder="Message subject"
                      style={{
                        width: "100%",
                        background: "#ffffff",
                        borderTop: "2px solid #808080",
                        borderLeft: "2px solid #808080",
                        borderBottom: "2px solid #ffffff",
                        borderRight: "2px solid #ffffff",
                        padding: "3px 5px",
                        fontSize: "11px",
                        fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                        color: "#000000",
                        outline: "none",
                        boxSizing: "border-box",
                      }}
                    />
                  </div>

                  {/* Message */}
                  <div style={{ marginBottom: "10px" }}>
                    <label style={{
                      display: "block",
                      fontSize: "11px",
                      fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                      marginBottom: "2px",
                      color: "#000000",
                    }}>
                      Your Message:
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Type your message here..."
                      style={{
                        width: "100%",
                        background: "#ffffff",
                        borderTop: "2px solid #808080",
                        borderLeft: "2px solid #808080",
                        borderBottom: "2px solid #ffffff",
                        borderRight: "2px solid #ffffff",
                        padding: "3px 5px",
                        fontSize: "11px",
                        fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                        color: "#000000",
                        outline: "none",
                        resize: "vertical",
                        boxSizing: "border-box",
                      }}
                    />
                  </div>

                  {/* Buttons */}
                  <div style={{ display: "flex", gap: "6px", justifyContent: "flex-end" }}>
                    <button
                      type="reset"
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
                        minWidth: "75px",
                      }}
                    >
                      Clear
                    </button>
                    <button
                      type="submit"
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
                        minWidth: "75px",
                        outline: "2px solid #000080",
                      }}
                    >
                      {submitted ? "Sent!" : "Send"}
                    </button>
                  </div>
                </form>
              </div>

              {/* Success message */}
              {submitted && (
                <div style={{
                  background: "#c0c0c0",
                  borderTop: "2px solid #ffffff",
                  borderLeft: "2px solid #ffffff",
                  borderBottom: "2px solid #404040",
                  borderRight: "2px solid #404040",
                  boxShadow: "2px 2px 0px #000000",
                  padding: "0",
                }}>
                  <div style={{
                    background: "linear-gradient(to right, #000080, #1084d0)",
                    padding: "3px 6px",
                    color: "#ffffff",
                    fontWeight: "bold",
                    fontSize: "11px",
                    fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                  }}>
                    Information
                  </div>
                  <div style={{
                    padding: "12px 16px",
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                  }}>
                    <span style={{ fontSize: "24px", color: "#000080" }}>ℹ</span>
                    <p style={{
                      fontSize: "11px",
                      fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                      color: "#000000",
                    }}>
                      Your message has been sent successfully!<br />
                      We will get back to you within 24 hours.
                    </p>
                  </div>
                  <div style={{ padding: "0 12px 10px", display: "flex", justifyContent: "center" }}>
                    <button
                      onClick={() => setSubmitted(false)}
                      style={{
                        background: "#c0c0c0",
                        borderTop: "2px solid #ffffff",
                        borderLeft: "2px solid #ffffff",
                        borderBottom: "2px solid #808080",
                        borderRight: "2px solid #808080",
                        padding: "3px 24px",
                        fontSize: "11px",
                        fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                        cursor: "pointer",
                        outline: "2px solid #000080",
                      }}
                    >
                      OK
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Right: info + map */}
            <div style={{ flex: "1 1 220px" }}>
              {/* Info panel */}
              <div style={{
                background: "#c0c0c0",
                borderTop: "2px solid #ffffff",
                borderLeft: "2px solid #ffffff",
                borderBottom: "2px solid #404040",
                borderRight: "2px solid #404040",
                boxShadow: "1px 1px 0px #000000",
                marginBottom: "10px",
              }}>
                <div style={{
                  background: "linear-gradient(to right, #000080, #1084d0)",
                  padding: "2px 6px",
                  color: "#ffffff",
                  fontWeight: "bold",
                  fontSize: "10px",
                  fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                }}>
                  Store Information
                </div>
                <div style={{ padding: "8px" }}>
                  {[
                    { label: "Location", value: "Kuthambakkam, Tamil Nadu" },
                    { label: "Phone", value: "+91 98765 43210" },
                    { label: "Hours", value: "9 AM – 11 PM Daily" },
                    { label: "Status", value: "OPEN NOW" },
                  ].map(({ label, value }) => (
                    <div key={label} style={{
                      display: "flex",
                      flexDirection: "column",
                      padding: "4px 0",
                      borderBottom: "1px dotted #a0a0a0",
                      fontSize: "11px",
                      fontFamily: "'MS Sans Serif', Tahoma, Arial, sans-serif",
                    }}>
                      <span style={{ color: "#000080", fontWeight: "bold", fontSize: "10px" }}>{label}</span>
                      <span style={{ color: value === "OPEN NOW" ? "#008000" : "#000000", fontWeight: value === "OPEN NOW" ? "bold" : "normal" }}>
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map with sunken border */}
              <div style={{
                borderTop: "2px solid #808080",
                borderLeft: "2px solid #808080",
                borderBottom: "2px solid #ffffff",
                borderRight: "2px solid #ffffff",
                overflow: "hidden",
                height: 200,
              }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.5!2d80.1!3d13.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAwJzAwLjAiTiA4MMKwMDYnMDAuMCJF!5e0!3m2!1sen!2sin!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Royal Breeze Location"
                />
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
            <span>Ready</span>
            <span>We reply within 24 hours</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
