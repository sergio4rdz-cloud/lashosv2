import { Navbar } from "@/components/Navbar";

export default function Page() {
  return (
    <main>
      <Navbar />
      <section className="container">
        <p className="eyebrow">LashOS</p>
        <h1>Student Portal</h1>
        <p>Student profile, progress, badges, certificate status, saved notes, and portfolio will live here.</p>
        <div className="card" style={{ marginTop: 32 }}>
          <h2>Coming in Sprint 2</h2>
          <p>This page is scaffolded and ready for backend functionality.</p>
        </div>
      </section>
      <div className="footer">Student Portal</div>
    </main>
  );
}
