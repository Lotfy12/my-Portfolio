import { FadeIn } from "./Animations";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <FadeIn>
          <h2 className="section-title">About Me</h2>
          <div
            className="card"
            style={{ maxWidth: "800px", margin: "0 auto", lineHeight: "1.8" }}
          >
            <p
              style={{
                marginBottom: "1.5rem",
                fontSize: "1.1rem",
                color: "var(--text-secondary)",
              }}
            >
              I am a recent graduate with a passion for web development. My
              journey started with graphic design, where I gained proficiency in
              Photoshop, and gradually shifted toward development. Although I am
              just starting out, I am excited to explore both frontend and
              backend development, with a future goal of becoming a full-stack
              developer.
            </p>
            <p
              style={{
                fontSize: "1.1rem",
                color: "var(--text-secondary)",
                marginBottom: "1.5rem",
              }}
            >
              My technical expertise includes HTML, CSS, JavaScript, TypeScript,
              Git, and frameworks such as React.js and Next.js. I aim to combine
              my creative skills with my technical knowledge to build
              professional, scalable websites and applications.
            </p>

            <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)" }}>
              In addition to my front-end skills, I have good knowledge of
              programming and problem-solving with C++, Object-Oriented
              Programming (OOP), and Data Structures. This helps me write clean
              and efficient code.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
