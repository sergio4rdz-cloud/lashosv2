import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { courseModules, studentDemo } from "@/data/courses";

type Props = {
  params: {
    moduleId: string;
  };
};

export default function ModulePage({ params }: Props) {
  const language = studentDemo.language;
  const module = courseModules.find((item) => item.id === params.moduleId) || courseModules[0];
  const lesson = module.lessons[0];

  return (
    <main>
      <Navbar />
      <section className="container">
        <p className="eyebrow">Course Module</p>
        <h1>{module.title[language]}</h1>
        <p>{module.description[language]}</p>

        {lesson ? (
          <div className="lessonLayout" style={{ marginTop: 32 }}>
            <div className="videoBox">
              <iframe src={lesson.video[language]} allowFullScreen />
              <div className="videoBody">
                <h2>{lesson.title[language]}</h2>
                <p>Watch inside LashOS, then complete the quiz and assignment.</p>
              </div>
            </div>

            <div>
              <div className="step"><strong>1. Watch</strong><p>Watch the full lesson.</p></div>
              <div className="step"><strong>2. Learn</strong><p>Read lesson notes.</p></div>
              <div className="step"><strong>3. Practice</strong><p>Complete the assignment.</p></div>
              <div className="step"><strong>4. Quiz</strong><p>Answer the knowledge check.</p></div>
              <div className="prompt">AI Coach: Explain this lesson like I am brand new, then quiz me with 5 questions.</div>
            </div>
          </div>
        ) : (
          <div className="card" style={{ marginTop: 32 }}>
            <h2>Lessons coming next</h2>
            <p>This module is ready for lessons to be added in the instructor portal.</p>
          </div>
        )}

        <div style={{ marginTop: 32 }}>
          <Link href="/dashboard" className="button buttonLight">Back to Dashboard</Link>
        </div>
      </section>
      <div className="footer">Lesson Player</div>
    </main>
  );
}
