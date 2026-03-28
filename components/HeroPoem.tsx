interface HeroPoemProps {
  lines: string[];
  author?: string;
}

export default function HeroPoem({ lines, author = "Matter of Words" }: HeroPoemProps) {
  return (
    <div className="py-28 text-center">
      <div className="mx-auto max-w-[700px] px-6">
        {lines.map((line, i) => (
          <p
            key={i}
            className={`font-serif text-xl italic leading-[1.9] text-text-body md:text-2xl ${
              line === "" ? "mt-6" : ""
            }`}
          >
            {line || "\u00A0"}
          </p>
        ))}
        {author && (
          <p className="mt-10 font-sans text-sm tracking-wide text-text-meta">
            — {author}
          </p>
        )}
      </div>
    </div>
  );
}
