import { Sticker } from "@/components/sticker";
import { education } from "@/content/education";

export function Education() {
  return (
    <section id="education" className="section wrap split">
      <div className="split-title">
        <h2>Education</h2>
        <Sticker name="book-stack" size={104} rotate={-6} />
        <Sticker name="school-backpack" size={96} rotate={8} extra />
      </div>
      <ul className="facts">
        {education.map((item) => (
          <li key={item.school}>
            <h3>{item.school}</h3>
            <p>{item.degree}</p>
            <p className="date">{item.dateRange}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
