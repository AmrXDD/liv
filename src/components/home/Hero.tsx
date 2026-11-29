import { useTranslation } from "react-i18next";
import { Container } from "@/components/ui/Container";
import { Link } from "@/lib/langRouting";
import { IR_QUIZ_PATH } from "@/lib/routes";

/**
 * Home page hero (approved design 2026-11-29, livcontentgen/knowledge/2026-11-29-homepage-hero).
 * Desktop: text 7 : photo 5, proof card overlapping the photo's lower inside corner.
 * Mobile order: text, button, quiz link, photo + card, pills, disclaimer.
 * Copy lives in src/content/{en,ar}.json under "homeHero" (gender neutral, home page only).
 */
export function Hero() {
  const { t } = useTranslation();
  const pills = (t("homeHero.pills", { returnObjects: true }) as string[]) || [];
  // Keep "Insulin resistance." together on one line.
  const title = t("homeHero.title").replace(". ", ". ");

  return (
    <section className="bg-[#f9f6f1] text-[#0d0d0d]">
      <Container>
        <div className="grid items-center gap-x-[72px] gap-y-6 pb-12 pt-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:grid-rows-[1fr_auto] lg:pb-12 lg:pt-14">
          {/* Text + buttons */}
          <div className="flex flex-col gap-5 lg:col-start-1 lg:row-start-1 lg:self-end lg:gap-6">
            <div className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#006c45]">
              {t("homeHero.eyebrow")}
            </div>
            <h1 className="text-balance text-[34px] font-black leading-[1.12] tracking-normal lg:text-[56px] lg:leading-[1.08] rtl:leading-[1.25] rtl:lg:leading-[1.2]">
              {title}
            </h1>
            <p className="max-w-[600px] text-pretty text-[17px] leading-[1.55] text-[#2a2a2a] lg:text-[19px]">
              {t("homeHero.subhead")}
            </p>
            <div className="mt-1 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-7 lg:mt-2">
              <Link
                to="/consultations"
                className="inline-flex items-center justify-center rounded-full bg-[#006c45] px-8 py-4 text-lg font-bold text-white shadow-[0_24px_60px_-12px_rgba(0,108,69,0.25)] transition-colors hover:bg-[#00543a] lg:py-[18px]"
              >
                {t("homeHero.primary")}
              </Link>
              <Link
                to={IR_QUIZ_PATH}
                className="text-base font-semibold text-[#006c45] underline underline-offset-[3px] hover:text-[#00543a]"
              >
                {t("homeHero.quiz")}
              </Link>
            </div>
          </div>

          {/* Photo + proof card */}
          <div className="relative mt-2 h-[460px] sm:h-[560px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:h-[680px]">
            <img
              src="/home/hero-hike.webp"
              alt={t("homeHero.photoAlt")}
              width={1040}
              height={1300}
              {...{ fetchpriority: "high" }}
              decoding="async"
              className="h-full w-full rounded-[28px] object-cover object-[50%_60%]"
            />
            <div className="absolute bottom-4 start-4 flex items-center gap-3.5 rounded-[20px] bg-white p-3 shadow-[0_12px_32px_rgba(0,108,69,0.10),0_2px_6px_rgba(13,13,13,0.06)] lg:-start-10 lg:bottom-10">
              <img
                src="/home/hero-meter.webp"
                alt={t("homeHero.meterAlt")}
                width={80}
                height={100}
                loading="eager"
                decoding="async"
                className="h-[100px] w-20 rounded-xl object-cover"
              />
              <div className="flex flex-col gap-0.5 pe-3">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#006c45]">
                  {t("homeHero.proofLabel")}
                </span>
                <span dir="ltr" className="text-start text-[32px] font-black leading-[1.1]">
                  79{" "}
                  <span className="text-[15px] font-semibold text-[#5a5a5a]">mg/dL</span>
                </span>
                <span className="text-[13px] text-[#5a5a5a]">{t("homeHero.proofNote")}</span>
              </div>
            </div>
          </div>

          {/* Pills + disclaimer */}
          <div className="flex flex-col gap-4 lg:col-start-1 lg:row-start-2 lg:self-start">
            <ul className="flex flex-wrap gap-3 text-[15px] font-semibold text-[#2a2a2a]">
              {pills.map((p) => (
                <li key={p} className="rounded-full bg-[#e8f0ec] px-4 py-2">
                  {p}
                </li>
              ))}
            </ul>
            <p className="max-w-[560px] text-xs leading-[1.55] text-[#5a5a5a]">
              {t("homeHero.disclaimer")}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
