import Image from "next/image";

type Variant = "harness" | "catalogue" | "judgment";

const SRC: Record<Variant, string> = {
  harness: "/showcase/why-visual-harness.png",
  catalogue: "/showcase/why-visual-catalogue.png",
  judgment: "/showcase/why-visual-judgment.png",
};

const LABELS: Record<Variant, string> = {
  harness: "Harness-first labs",
  catalogue: "Scale-ready catalogue",
  judgment: "Human-grade decisions",
};

export function WhyFeatureVisual({ variant }: { variant: Variant }) {
  return (
    <div className="lp-why-feature__visual-wrap">
      <Image
        src={SRC[variant]}
        alt=""
        width={152}
        height={152}
        className="lp-why-feature__visual-img"
        sizes="152px"
      />
      <span className="sr-only">{LABELS[variant]}</span>
    </div>
  );
}