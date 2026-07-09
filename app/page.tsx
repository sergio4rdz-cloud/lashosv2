import Link from "next/link";
import { Navbar } from "@/components/Navbar";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <section className="container hero">
        <div>
          <p className="eyebrow">The Operating System for Lash Education</p>
          <h1>The Lash Academy powered by LashOS</h1>
          <p>
            A premium bilingual learning platform with student dashboards,
            embedded lessons, quizzes, progress tracking, certificates, and instructor tools.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
            <Link href="/dashboard" className="button buttonGold">Start Learning</Link>
            <Link href="/courses" className="button buttonLight">View Curriculum</Link>
          </div>
        </div>

        <div className="heroPanel">
          <div className="screen">
            <div className="floatCard floatTwo">
              <strong>Current Streak</strong>
              <p style={{ margin: "8px 0 0" }}>🔥 1 Day</p>
            </div>
            <div className="floatCard floatOne">
              <strong>Continue Learning</strong>
              <p>Module 1 · What is a Lash Artist?</p>
              <div className="progress">
                <div className="progressFill" style={{ width: "6%" }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container">
        <div className="grid gridFour">
          <div className="card"><h3>Student Login</h3><p>Account system ready for Supabase.</p></div>
          <div className="card"><h3>Progress</h3><p>Track lessons, XP, streaks, and certificates.</p></div>
          <div className="card"><h3>English + Spanish</h3><p>Two learning paths in one platform.</p></div>
          <div className="card"><h3>Instructor Tools</h3><p>Future portal for creating lessons.</p></div>
        </div>
      </section>

      <div className="footer">LashOS · The platform powering The Lash Academy</div>
    </main>
  );
}
