import { FadeIn, StaggerContainer, StaggerItem } from "./Animations";

export default function Services() {
  const services = [
    "Web Application Design",
    "Frontend Development using React.js and Next.js",
  ];

  return (
    <section id="services" className="section">
      <div className="container">
        <FadeIn>
          <h2 className="section-title">Services</h2>
        </FadeIn>

        <StaggerContainer className="grid-2">
          {services.map((service, index) => (
            <StaggerItem
              key={index}
              className="card"
              style={{ textAlign: "center", padding: "3rem 2rem" }}
            >
              <h3 style={{ fontSize: "1.25rem", color: "var(--text-main)" }}>
                {service}
              </h3>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
