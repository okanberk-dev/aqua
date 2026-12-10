import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

export function SectionHead({ title, text, id, action }: { title: ReactNode; text?: ReactNode; id?: string; action?: ReactNode }) {
  return (
    <div className="grid-12 mb-8 gap-y-4 border-b border-ash-12 pb-6 md:mb-10 md:pb-8">
      <Reveal as="h2" id={id} className="t-h2 col-span-4 md:col-span-7">
        {title}
      </Reveal>
      {(text || action) && (
        <div className="col-span-4 flex flex-col items-start gap-4 self-end md:col-span-5 md:col-start-8 xl:col-span-4 xl:col-start-9">
          {text && <p className="t-body max-w-[46ch]">{text}</p>}
          {action}
        </div>
      )}
    </div>
  );
}
