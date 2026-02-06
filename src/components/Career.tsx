import { FadeIn } from "./Animations";

export default function Career() {
  return (
    <section className="section" style={{ background: "var(--surface-hover)" }}>
      <div className="container" style={{ textAlign: "center" }}>
        <FadeIn>
          <h2 className="section-title">Career Objective</h2>
          <p
            style={{
              maxWidth: "800px",
              margin: "0 auto",
              fontSize: "1.2rem",
              color: "var(--text-secondary)",
            }}
          >
            My goal is to become a full-stack developer by expanding my
            knowledge in backend technologies and learning how to create
            scalable, robust web applications. I am committed to continuous
            learning and contributing to meaningful projects that enhance user
            experiences.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
