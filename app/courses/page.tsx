import { Navbar } from "@/components/Navbar";
import { ModuleCard } from "@/components/ModuleCard";
import { courseModules, studentDemo } from "@/data/courses";

export default function CoursesPage() {
  const language = studentDemo.language;

  return (
    <main>
      <Navbar />
      <section className="container">
        <p className="eyebrow">Course Catalog</p>
        <h1>The Lash Academy</h1>
        <p>A bilingual learning path from beginner foundations to business-ready lash artist.</p>

        <div className="grid gridThree" style={{ marginTop: 32 }}>
          {courseModules.map((module, index) => (
            <ModuleCard key={module.id} module={module} language={language} index={index} />
          ))}
        </div>
      </section>
      <div className="footer">Course Catalog</div>
    </main>
  );
}
