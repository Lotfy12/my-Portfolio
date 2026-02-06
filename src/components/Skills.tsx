import { FadeIn, StaggerContainer, StaggerItem } from "./Animations";

export default function Skills() {
  const skills = {
    Languages: ["HTML", "CSS", "JavaScript", "TypeScript"],
    Frameworks: ["React.js", "Next.js"],
    Tools: ["Git", "GitHub", "Tailwind CSS"],
    Software_skills: ["C++ ", "OOP", "Data Structures", "Algorithms"],
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        <FadeIn>
          <h2 className="section-title">Skills</h2>
        </FadeIn>
        <StaggerContainer className="grid-3">
          {Object.entries(skills).map(([category, items]) => (
            <StaggerItem key={category} className="card">
              <h3 className="category-title">{category.replace("_", " ")}</h3>
              <div className="skills-list">
                {items.map((item) => (
                  <span key={item} className="skill-item">
                    {item}
                  </span>
                ))}
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
