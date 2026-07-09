import Link from "next/link";

export function Navbar() {
  return (
    <nav className="nav">
      <div className="navInner">
        <Link href="/" className="brand">LashOS</Link>
        <div className="navLinks">
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/courses">Courses</Link>
          <Link href="/student">Student</Link>
          <Link href="/instructor">Instructor</Link>
          <Link href="/admin">Admin</Link>
        </div>
        <Link href="/dashboard" className="button buttonGold">Enter Academy</Link>
      </div>
    </nav>
  );
}
