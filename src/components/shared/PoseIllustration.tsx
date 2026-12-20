interface Props {
  poseId: string;
  className?: string;
  stroke?: string;
}

const strokeProps = (color: string) => ({
  stroke: color,
  strokeWidth: 6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  fill: "none",
});

function Head({ cx, cy, color }: { cx: number; cy: number; color: string }) {
  return <circle cx={cx} cy={cy} r={14} fill={color} />;
}

export function PoseIllustration({ poseId, className, stroke = "#294B38" }: Props) {
  const s = strokeProps(stroke);
  const content = (() => {
    switch (poseId) {
      case "mountain":
        return (
          <>
            <Head cx={100} cy={40} color={stroke} />
            <path d="M100 54V170" {...s} />
            <path d="M100 90L72 170" {...s} />
            <path d="M100 90L128 170" {...s} />
            <path d="M100 100L78 150" {...s} />
            <path d="M100 100L122 150" {...s} />
          </>
        );
      case "tree":
        return (
          <>
            <Head cx={102} cy={38} color={stroke} />
            <path d="M102 52V160" {...s} />
            <path d="M102 80L70 60" {...s} />
            <path d="M70 60L80 44" {...s} />
            <path d="M102 80L134 60" {...s} />
            <path d="M134 60L124 44" {...s} />
            <path d="M102 150L128 150" {...s} />
            <path d="M128 150Q150 140 150 108" {...s} />
            <path d="M102 150L102 185" {...s} />
          </>
        );
      case "warrior2":
        return (
          <>
            <Head cx={100} cy={46} color={stroke} />
            <path d="M100 60V128" {...s} />
            <path d="M100 128L58 180" {...s} />
            <path d="M100 128L148 182" {...s} />
            <path d="M48 96L152 96" {...s} />
            <path d="M48 96L36 86" {...s} />
            <path d="M152 96L164 108" {...s} />
          </>
        );
      case "goddess":
        return (
          <>
            <Head cx={100} cy={40} color={stroke} />
            <path d="M100 54V110" {...s} />
            <path d="M100 110L62 176" {...s} />
            <path d="M100 110L138 176" {...s} />
            <path d="M62 176L96 176" {...s} />
            <path d="M138 176L104 176" {...s} />
            <path d="M100 78L68 78" {...s} />
            <path d="M68 78L68 50" {...s} />
            <path d="M100 78L132 78" {...s} />
            <path d="M132 78L132 50" {...s} />
          </>
        );
      case "side-angle":
        return (
          <>
            <Head cx={64} cy={76} color={stroke} />
            <path d="M64 90L104 132" {...s} />
            <path d="M104 132L60 178" {...s} />
            <path d="M104 132L156 150" {...s} />
            <path d="M156 150L172 190" {...s} />
            <path d="M64 90L22 56" {...s} />
            <path d="M22 56L30 38" {...s} />
          </>
        );
      default:
        return <Head cx={100} cy={100} color={stroke} />;
    }
  })();

  return (
    <svg viewBox="0 0 200 220" className={className} role="img" aria-label={`${poseId} pose illustration`}>
      {content}
    </svg>
  );
}
