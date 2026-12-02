export default function PageIntro({ number, label, title, text }) {
  return (
    <section className="page-intro">
      <div className="container">
        <span className="eyebrow">
          {number} — {label}
        </span>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  );
}
