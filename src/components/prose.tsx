function rich(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

export function Prose({ text }: { text: string }) {
  const blocks = text.trim().split(/\n{2,}/);
  return (
    <div className="max-w-3xl text-base leading-relaxed text-ink">
      {blocks.map((block, index) => {
        const line = block.trim();
        if (line.startsWith("## ")) {
          return (
            <h2 key={index} className="mt-10 font-serif text-3xl leading-tight text-ink first:mt-0">
              {line.slice(3)}
            </h2>
          );
        }
        const rows = line.split("\n");
        if (rows.every((row) => row.startsWith("— ") || row.startsWith("- "))) {
          return (
            <ul key={index} className="mt-4 space-y-2">
              {rows.map((row) => (
                <li key={row} className="flex gap-3">
                  <span className="mt-2 h-px w-4 shrink-0 bg-pompeian" />
                  <span>{rich(row.replace(/^[—-]\s/, ""))}</span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={index} className="mt-4 first:mt-0">
            {rows.map((row, rowIndex) => (
              <span key={rowIndex}>
                {rowIndex > 0 ? <br /> : null}
                {rich(row)}
              </span>
            ))}
          </p>
        );
      })}
    </div>
  );
}
