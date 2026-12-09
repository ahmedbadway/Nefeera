import { config } from "../data/Config.js";
import { useContent, useLanguage } from "../utils/UseLanguage.js";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

/**
 * Testimonials.
 *
 * NOTHING HERE IS INVENTED. The quotes come from `reviews` in Config.js, where
 * the client adds real, permissioned ones in both languages. While that list
 * is empty the section renders nothing at all: a "to be added" card is a note
 * for the team, not something a visitor should see.
 *
 * THE ONE SECTION WITHOUT A WRAPPING PANEL: the heading gets a small glass
 * plate of its own and the cards float free over the film, offset
 * vertically. Three identical cards in a level row inside a box is the stock
 * template shape this avoids.
 */
export default function Testimonials() {
  const { testimonials } = useContent();
  const language = useLanguage();

  // A review shows only in a language it was written in; a missing
  // translation hides that card rather than showing the other language.
  const items = config.reviews
    .map((review, index) => ({
      id: `review-${index}`,
      quote: language === "ar" ? review.quoteAr : review.quoteEn,
      attribution: language === "ar" ? review.nameAr : review.nameEn,
    }))
    .filter((item) => Boolean(item.quote));

  if (items.length === 0) return null;

  // Vertical offsets, applied only from the large breakpoint up.
  const offsets = ["lg:mt-0", "lg:mt-14", "lg:mt-6"];

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative py-16 sm:py-20 lg:py-24"
    >
      <div className="shell">
        <div className="glass inline-block rounded-3xl p-6 sm:p-8 lg:p-10">
          <SectionHeading
            id="testimonials-heading"
            eyebrow={testimonials.eyebrow}
            headline={testimonials.headline}
          />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.07} className={offsets[index % offsets.length]}>
              <figure className="glass flex h-full min-h-[14rem] flex-col justify-between rounded-2xl p-7">
                <div>
                  <span
                    aria-hidden="true"
                    className="font-display text-[2rem] leading-none text-champagne-deep/60"
                  >
                    &ldquo;
                  </span>
                  <blockquote className="mt-4">
                    <p className="font-display text-[1.125rem] leading-[1.55] text-ink">
                      {item.quote}
                    </p>
                  </blockquote>
                </div>
                {item.attribution ? (
                  <figcaption className="mt-7 text-[0.75rem] uppercase tracking-wide2 text-ink-muted">
                    {item.attribution}
                  </figcaption>
                ) : null}
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
