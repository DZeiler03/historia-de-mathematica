import katex from "katex";

type FormulaProps = {
  tex: string;
  display?: boolean;
};

export function Formula({ tex, display = true }: FormulaProps) {
  const html = katex.renderToString(tex, {
    throwOnError: false,
    displayMode: display,
    output: "html",
    strict: "ignore",
  });

  return (
    <div
      className={display ? "formula-display" : "formula-inline"}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
