import Link from "next/link";
import { routes } from "@/config/routes";

type EventAboutProps = {
  paragraphs: string[];
};

export function EventAbout({ paragraphs }: EventAboutProps) {
  return (
    <section aria-labelledby="event-about-heading">
      <h2 id="event-about-heading" className="lp-event-ink text-lg font-semibold">
        About the event
      </h2>
      <div className="lp-event-body mt-5 space-y-6 text-[15px] leading-[1.7]">
        {paragraphs.map((text, i) => (
          <p key={i}>
            {text.split("Contact —").map((part, j, arr) =>
              j < arr.length - 1 ? (
                <span key={j}>
                  {part}
                  <Link href={routes.contact} className="text-[#FF4D4D] underline underline-offset-4">
                    Contact
                  </Link>
                  {" —"}
                </span>
              ) : (
                <span key={j}>{part}</span>
              ),
            )}
          </p>
        ))}
      </div>
    </section>
  );
}
