import { Navbar } from "@/components/Navbar";

export default function Page() {
  return (
    <main>
      <Navbar />
      <section className="container">
        <p className="eyebrow">LashOS</p>
        <h1>Admin Dashboard</h1>
        <p>Manage students, academies, analytics, certificates, and platform settings.</p>
        <div className="card" style={{ marginTop: 32 }}>
          <h2>Coming in Sprint 2</h2>
          <p>This page is scaffolded and ready for backend functionality.</p>
        </div>
      </section>
      <div className="footer">Admin Dashboard</div>
    </main>
  );
}
