import { FadeIn } from "./Animations";

export default function Hero() {
  return (
    <section
      id="hero"
      className="section"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        paddingTop: "80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decoration */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "10%",
          width: "300px",
          height: "300px",
          background: "var(--primary)",
          filter: "blur(150px)",
          opacity: 0.2,
          borderRadius: "50%",
          zIndex: -1,
        }}
      ></div>
      <div
        style={{
          position: "absolute",
          bottom: "20%",
          right: "10%",
          width: "400px",
          height: "400px",
          background: "var(--secondary)",
          filter: "blur(150px)",
          opacity: 0.2,
          borderRadius: "50%",
          zIndex: -1,
        }}
      ></div>

      <div className="container" style={{ textAlign: "center" }}>
        <FadeIn delay={0.1}>
          <h2
            style={{
              fontSize: "1.5rem",
              color: "var(--primary)",
              marginBottom: "1rem",
              fontWeight: 600,
            }}
          >
            Hello, I'm
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <h1
            style={{
              fontSize: "clamp(3rem, 5vw, 5rem)",
              fontWeight: 800,
              marginBottom: "1.5rem",
              lineHeight: 1.1,
              background: "linear-gradient(to bottom right, #fff, #9ca3af)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Mohamed Lotfy Youssef
          </h1>
        </FadeIn>

        <FadeIn delay={0.3}>
          <h3
            style={{
              fontSize: "2rem",
              color: "var(--text-secondary)",
              marginBottom: "2rem",
            }}
          >
            Junior Frontend Developer
          </h3>
        </FadeIn>

        <FadeIn delay={0.4}>
          <p
            style={{
              maxWidth: "600px",
              margin: "0 auto 3rem",
              color: "var(--text-muted)",
              fontSize: "1.15rem",
            }}
          >
            Passionate about creating seamless user experiences with modern web
            technologies. Always striving to improve my coding skills and build
            impactful solutions.
          </p>
        </FadeIn>

        <FadeIn delay={0.5}>
          <div
            style={{ display: "flex", gap: "1.5rem", justifyContent: "center" }}
          >
            <a href="#projects" className="btn btn-primary">
              Projects
            </a>
            <a href="#contact" className="btn btn-outline">
              Get In Touch
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
