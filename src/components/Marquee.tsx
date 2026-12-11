import { marquee } from "../data/content";

export default function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee__track">
        {items.map((item, i) => (
          <span key={`${item}-${i}`} className={i % 2 ? "marquee__item marquee__item--outline" : "marquee__item"}>
            {item}
            <span className="marquee__star">*</span>
          </span>
        ))}
      </div>
    </div>
  );
}
