import CourseCard from "./CourseCard";
import { coursesData } from "../data/coursesData";

function CoursesSection() {
  return (
    <section id="ensino" className="courses-section">
      <div className="courses-header">
        <h2 className="courses-title">
          NOSSAS <span className="highlight-orange">TRILHAS</span> DE{" "}
          <span className="highlight-green">ENSINO</span>
        </h2>
        <p className="courses-subtitle">
          Metodologia prática dividida por faixa etária para cada aluno evoluir
          no seu próprio ritmo.
        </p>
      </div>

      <div className="courses-grid">
        {coursesData.map((course) => (
          <CourseCard key={course.id} {...course} />
        ))}
      </div>
    </section>
  );
}

export default CoursesSection;