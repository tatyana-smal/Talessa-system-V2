import type { DirectionIcon, PathIcon } from "@/i18n/aboutStrings";

const shapes: Record<PathIcon | "analytics" | "layers", string[]> = {
  math: ["M23 7H9l9 9-9 9h14"],
  business: ["M5 11h22v16H5z", "M12 11V6h8v5", "M5 18h22"],
  design: ["M5 27l3-9L21 5l6 6-13 13z", "M18 8l6 6"],
  engineering: ["M10 9l-7 7 7 7", "M22 9l7 7-7 7", "M19 5l-6 22"],
  development: ["M16 3l12 7v12l-12 7-12-7V10z", "M4 10l12 7 12-7", "M16 17v12"],
  analytics: ["M6 28V19", "M16 28V12", "M26 28V4"],
  layers: ["M16 4l13 7-13 7L3 11z", "M3 17l13 7 13-7", "M3 23l13 7 13-7"],
};

const laptop = ["M5 7h22v15H5z", "M2 26h28"];

function Icon({ paths }: { paths: string[] }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" className="about-icon">
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

export function StepIcon({ name }: { name: PathIcon }) {
  return <Icon paths={shapes[name]} />;
}

/** У напрямках значки дизайну й розробки інші, ніж у «Моєму шляху» (як у Figma). */
export function FocusIcon({ name }: { name: DirectionIcon }) {
  if (name === "design") return <Icon paths={laptop} />;
  if (name === "development") return <Icon paths={shapes.layers} />;
  return <Icon paths={shapes[name]} />;
}
