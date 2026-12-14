import { motion } from "framer-motion";
import { personalizeText, siteConfig } from "../config";
import { SmartPhoto } from "./SmartPhoto";

export function StoryTimelineSection() {
  const moments = siteConfig.story.moments;

  return (
    <section id="story" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-xs font-medium tracking-[0.18em] text-[#9A6073] uppercase">
            Timeline
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-[#3D2430] sm:text-5xl">
            {personalizeText(siteConfig.story.heading)}
          </h2>
          <p className="mt-2 text-sm text-[#745462] sm:text-base">
            {personalizeText(siteConfig.story.subheading)}
          </p>
        </div>

        <div className="relative mt-14">
          {/* Vertical timeline stem */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-4 w-px bg-gradient-to-b from-transparent via-[#D9A7B8]/70 to-transparent md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12 md:space-y-16">
            {moments.map((moment, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.article
                  key={moment.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="relative pl-12 md:grid md:grid-cols-2 md:items-center md:gap-12 md:pl-0"
                >
                  {/* Rose-gold timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute top-6 left-[11px] z-10 h-3 w-3 rounded-full border-2 border-[#FFF9F7] bg-[#C95B7A] ring-4 ring-[#F9DCE6] md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                  />

                  {/* Photo Side */}
                  <div className={isEven ? "md:pr-6" : "md:order-2 md:pl-6"}>
                    <div className="overflow-hidden rounded-2xl border border-[#D9A7B8]/30 bg-white p-2.5 shadow-sm">
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#FBE9EF]">
                        <SmartPhoto
                          src={moment.photo}
                          alt={personalizeText(moment.photoAlt)}
                          fallbackLabel={personalizeText(moment.title)}
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Story Copy Side */}
                  <div className={`mt-4 md:mt-0 ${isEven ? "md:pl-6" : "md:order-1 md:pr-6 md:text-right"}`}>
                    <p className="text-xs font-medium tracking-[0.14em] text-[#C95B7A] uppercase">
                      {personalizeText(moment.date)}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#3D2430] sm:text-3xl">
                      {personalizeText(moment.title)}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#6E4F5D] sm:text-base">
                      {personalizeText(moment.note)}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
