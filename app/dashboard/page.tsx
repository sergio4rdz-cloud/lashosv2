import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { ProgressBar } from "@/components/ProgressBar";
import { courseModules, studentDemo } from "@/data/courses";

export default function DashboardPage() {
  const language = studentDemo.language;
  const currentModule = courseModules[0];
  const currentLesson = currentModule.lessons[0];

  return (
    <main>
      <Navbar />
      <section className="container">
        <p className="eyebrow">Student Dashboard</p>
        <h1>Welcome Back 👋</h1>

        <div className="grid gridTwo">
          <div className="card">
            <p className="eyebrow">Continue Learning</p>
            <h2>{currentModule.title[language]}</h2>
            <p>{currentLesson.title[language]}</p>
            <ProgressBar value={studentDemo.progress} />
            <p>{studentDemo.progress}% complete</p>
            <Link href={`/courses/${currentModule.id}`} className="button buttonGold">
              Continue Lesson
            </Link>
          </div>

          <div className="card">
            <h2>Today&apos;s Goal</h2>
            <p>Watch one lesson, take one quiz, earn 120 XP, and keep your streak.</p>
            <div className="grid">
              <span className="pill">XP: {studentDemo.xp}</span>
              <span className="pill">Streak: {studentDemo.streak} Day</span>
              <span className="pill">Certificate: 6%</span>
            </div>
          </div>
        </div>
      </section>
      <div className="footer">LashOS Student Dashboard</div>
    </main>
  );
}
