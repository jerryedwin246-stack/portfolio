import Link from "next/link";

export default function PageHeader({ tag, title, text, crumb }) {
  return (
    <section className="page-header">
      <div className="container">
        <div className="page-header-card">
          <div>
            <span className="pill">{tag}</span>
            <h1>{title}</h1>
            <p>{text}</p>
          </div>
          <div className="breadcrumb">
            <Link href="/">HOME</Link>
            <span>/</span>
            <strong>{crumb}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
