import { FadeIn, ScaleIn } from "./Animations";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container" style={{ textAlign: "center" }}>
        <FadeIn>
          <h2 className="section-title">Get In Touch</h2>
        </FadeIn>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "2rem",
            flexWrap: "wrap",
          }}
        >
          <ScaleIn delay={0.1}>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=lotfymohmed35@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="card"
              style={{
                padding: "2rem",
                minWidth: "250px",
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                height: "100%",
                cursor: "pointer",
              }}
            >
              <h3 style={{ marginBottom: "0.5rem", color: "var(--primary)" }}>
                Email
              </h3>
              <span style={{ color: "var(--text-secondary)" }}>
                lotfymohmed35@gmail.com
              </span>
            </a>
          </ScaleIn>

          <ScaleIn delay={0.2}>
            <a
              href="https://wa.me/201025528641"
              target="_blank"
              rel="noopener noreferrer"
              className="card"
              style={{
                padding: "2rem",
                minWidth: "250px",
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                height: "100%",
                cursor: "pointer",
              }}
            >
              <h3 style={{ marginBottom: "0.5rem", color: "var(--primary)" }}>
                WhatsApp
              </h3>
              <span style={{ color: "var(--text-secondary)" }}>
                +20 102 552 8641
              </span>
            </a>
          </ScaleIn>

          <ScaleIn delay={0.3}>
            <a
              href="https://www.linkedin.com/in/mohamed-lotfy-youssef/"
              target="_blank"
              className="card"
              style={{
                padding: "2rem",
                minWidth: "250px",
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                height: "100%",
                cursor: "pointer",
              }}
            >
              <h3 style={{ marginBottom: "0.5rem", color: "var(--primary)" }}>
                LinkedIn
              </h3>
              <span style={{ color: "var(--text-secondary)" }}>
                Mohamed Lotfy
              </span>
            </a>
          </ScaleIn>

          <ScaleIn delay={0.4}>
            <a
              href="https://github.com/Lotfy12"
              target="_blank"
              className="card"
              style={{
                padding: "2rem",
                minWidth: "250px",
                textDecoration: "none",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                height: "100%",
                cursor: "pointer",
              }}
            >
              <h3 style={{ marginBottom: "0.5rem", color: "var(--primary)" }}>
                GitHub
              </h3>
              <span style={{ color: "var(--text-secondary)" }}>
                Mohamed Lotfy
              </span>
            </a>
          </ScaleIn>
        </div>
      </div>
    </section>
  );
}
