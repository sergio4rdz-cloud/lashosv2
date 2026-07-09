import Link from "next/link";

type Props = {
  module: any;
  language: "en" | "es";
  index: number;
};

export function ModuleCard({ module, language, index }: Props) {
  return (
    <Link href={`/courses/${module.id}`} className="card moduleCard">
      <div className="badge">{String(index + 1).padStart(2, "0")}</div>
      <h3>{module.title[language]}</h3>
      <p>{module.description[language]}</p>
      <span className="pill">Open Module</span>
    </Link>
  );
}
