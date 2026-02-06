import { FadeIn, StaggerContainer, StaggerItem } from "./Animations";
import Image from "next/image";

import image1 from "@/assets/1.png";
import image2 from "@/assets/2.jpg";
import image3 from "@/assets/3.png";
import image4 from "@/assets/4.png";
import image5 from "@/assets/5.png";
import image6 from "@/assets/6.png";

export default function Projects() {
  const projects = [
    {
      title: "El-Manzoma",
      description:
        "A complete system that manages all organizational data. Built with React and styled using CSS Modules.",
      tech: ["React", "CSS Modules", "Supabase"],
      link: "https://el-manzoma.vercel.app/",
      image: image1,
    },
    {
      title: "The Wild Oasis Website",
      description:
        "A beautifully designed landing page for a fictional travel company, built with Next.js and CSS.",
      tech: ["Next.js", "CSS", "Supabase"],
      link: "https://the-wild-oasis-website-six-tau.vercel.app/",
      image: image2,
    },
    {
      title: "Wild Oasis Dashboard",
      description:
        "A professional dashboard with live data and user management, built using React.js.",
      tech: ["React.js", "Supabase"],
      link: "https://the-wild-oasis-dashboard-8va1.vercel.app/",
      image: image3,
    },
    {
      title: "Education Online",
      description:
        "An online education platform prototype showcasing my React and Next.js skills.",
      tech: ["React.js", "Next.js"],
      link: "https://education-online-lyart.vercel.app/",
      image: image4,
    },
    {
      title: "Car Agency Project",
      description:
        "A car dealership website with an interactive vehicle listing page, built with React.js.",
      tech: ["React.js", "TailWind CSS"],
      link: "https://car-agency-omega.vercel.app/",
      image: image5,
    },
    {
      title: "Detecting Air Pollution Using IoT",
      description:
        "My graduation project. The team used Arduino sensors to measure air elements and store data in CSV files. I was responsible for reading the data and displaying it on the website.",
      tech: ["React.js", "Css Modules"],
      link: "https://detecting-air-pollution-using-iot.vercel.app/",
      image: image6,
    },
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <FadeIn>
          <h2 className="section-title">Projects</h2>
        </FadeIn>

        <StaggerContainer className="grid-3">
          {projects.map((project) => (
            <StaggerItem
              key={project.title}
              className="card"
              style={{
                display: "flex",
                flexDirection: "column",
                height: "100%",
              }}
            >
              <div
                style={{
                  position: "relative",
                  height: "180px",
                  borderRadius: "0.5rem",
                  marginBottom: "1.5rem",
                  background:
                    "linear-gradient(45deg, var(--surface-hover), var(--background))",
                  border: "1px solid var(--border)",
                  overflow: "hidden",
                }}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  style={{ objectFit: "contain" }}
                  priority
                />
              </div>

              <h3 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>
                {project.title}
              </h3>

              <p
                style={{
                  color: "var(--text-secondary)",
                  marginBottom: "1.5rem",
                  flexGrow: 1,
                }}
              >
                {project.description}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--primary)",
                      fontWeight: 600,
                    }}
                  >
                    #{tech}
                  </span>
                ))}
              </div>

              <div style={{ marginTop: "auto", paddingTop: "1.5rem" }}>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ width: "100%", textAlign: "center" }}
                >
                  View Demo
                </a>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
