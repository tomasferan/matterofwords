interface PoemFullProps {
  title: string;
  date: string;
  contentRo: string;
  contentEn: string;
  author?: string;
}

export default function PoemFull({
  title,
  date,
  contentRo,
  contentEn,
  author = "Matter of Words",
}: PoemFullProps) {
  const roLines = contentRo.split("\n");
  const enLines = contentEn.split("\n");

  return (
    <div className="py-28">
      <div className="mx-auto max-w-[700px] px-6 text-center">
        <h1 className="font-serif text-4xl font-bold text-text-dark md:text-5xl">
          {title}
        </h1>
        <time className="mt-4 block font-sans text-sm text-text-meta">
          {date}
        </time>

        <div className="mt-16 space-y-1">
          {roLines.map((line, i) => (
            <p
              key={i}
              className={`font-serif text-xl italic leading-[1.9] text-text-body md:text-2xl ${
                line.trim() === "" ? "mt-6" : ""
              }`}
            >
              {line.trim() || "\u00A0"}
            </p>
          ))}
        </div>

        <div className="mx-auto my-12 h-px w-16 bg-gold-brand" />

        <p className="mb-8 font-sans text-xs font-medium uppercase tracking-widest text-text-meta">
          In English:
        </p>

        <div className="space-y-1">
          {enLines.map((line, i) => (
            <p
              key={i}
              className={`font-sans text-lg leading-[1.9] text-text-body/80 md:text-xl ${
                line.trim() === "" ? "mt-6" : ""
              }`}
            >
              {line.trim() || "\u00A0"}
            </p>
          ))}
        </div>

        <p className="mt-12 font-sans text-sm text-text-meta">— {author}</p>
      </div>
    </div>
  );
}
