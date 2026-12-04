import Link from "next/link";
import Summary from "@/components/Summary";

const features = [
  { title: "Tez toping", text: "Nomi yoki izohi bo‘yicha qidiring, harf kattaligi ahamiyatsiz." },
  { title: "Aniq ajrating", text: "Kategoriya va summa oralig‘ini birga qo‘llang." },
  { title: "Tartiblang", text: "Sana yoki summa bo‘yicha ikki yo‘nalishda saralang." },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div>
          <h1>Har bir so‘mingiz <span>nazoratda.</span></h1>
          <p className="lead">Xarajatlaringizni yozib boring, eng kattalarini aniqlang va oyingizni osonroq rejalashtiring.</p>
          <div className="actions">
            <Link href="/expenses" className="btn">Xarajatlarni ko‘rish</Link>
            <Link href="/expenses/add" className="btn secondary">Xarajat qo‘shish</Link>
          </div>
        </div>
        <Summary />
      </section>
      <section className="features">
        {features.map((f) => (
          <article key={f.title} className="card">
            <h2>{f.title}</h2>
            <p className="muted">{f.text}</p>
          </article>
        ))}
      </section>
    </>
  );
}
