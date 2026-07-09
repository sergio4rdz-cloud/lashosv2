import { Navbar } from "@/components/Navbar";

export default function Page() {
  return (
    <main>
      <Navbar />
      <section className="container">
        <p className="eyebrow">LashOS</p>
        <h1>Instructor Portal</h1>
        <p>Create modules, add lessons, paste videos, write quizzes, upload downloads, and publish content.</p>
        <div className="card" style={{ marginTop: 32 }}>
          <h2>Coming in Sprint 2</h2>
          <p>This page is scaffolded and ready for backend functionality.</p>
        </div>
      </section>
      <div className="footer">Instructor Portal</div>
    </main>
  );
}
