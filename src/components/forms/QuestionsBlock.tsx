import { LeadForm } from "./LeadForm";
import { Reveal } from "@/components/ui/Reveal";

export function QuestionsBlock({ context }: { context?: string }) {
  return (
    <section className="wrap section-y !pt-0">
      <Reveal className="grid-12 gap-y-8 rounded-sm bg-surface px-5 py-10 md:px-8 md:py-14 xl:px-6 xl:py-14">
        <h2 className="t-h1 col-span-4 md:col-span-6">Any questions left?</h2>
        <div className="col-span-4 md:col-span-5 md:col-start-8 xl:col-span-4 xl:col-start-8">
          <p className="mb-10 text-[12px] leading-snug xl:text-[13px]">
            Fill out the feedback form and our specialist will consult you on any questions you may have.
          </p>
          <LeadForm kind="question" context={context} withTimezone className="max-w-[360px]" />
        </div>
      </Reveal>
    </section>
  );
}
