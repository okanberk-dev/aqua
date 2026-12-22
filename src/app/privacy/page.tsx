import type { ReactNode } from "react";
import { PageIntro, crumbs } from "@/components/page/PageIntro";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageGraph } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const META = {
  title: "Privacy notice",
  description: `What ${site.developer.name} does with the details you send through the website of ${site.name}: what we collect, why, for how long, and how to have it deleted.`,
  path: "/privacy",
  card: "privacy",
};
export const metadata = pageMeta(META);

const SECTIONS: { h: string; p: ReactNode[] }[] = [
  {
    h: "Who we are",
    p: [
      <>
        {site.developer.name} runs this website and is responsible for the details you send through it. Write to{" "}
        <a href={`mailto:${site.email}`} className="link whitespace-nowrap">
          {site.email}
        </a>{" "}
        or call{" "}
        <a href={site.phone.href} className="link whitespace-nowrap">
          {site.phone.display}
        </a>
        .
      </>,
    ],
  },
  {
    h: "What we collect",
    p: [
      "When you send a form, we receive your name and phone number, your e-mail address and message if you give them, and the page or home the form was opened from.",
      "Your saved homes and your comparison stay in your own browser (local storage). They are never sent to us.",
    ],
  },
  {
    h: "Why we use it",
    p: ["To answer you: to call back, send plans and prices, agree a visit or prepare an offer. We do not sell your details, and we do not use them for unrelated advertising."],
  },
  {
    h: "How long we keep it",
    p: ["If you do not buy a home, we delete your request after 12 months. If you do, we keep the details for as long as the law requires for the contract."],
  },
  {
    h: "What you can ask for",
    p: ["You can ask us at any time to show, correct or delete your details, or to stop contacting you. We answer within 30 days."],
  },
  {
    h: "Cookies",
    p: ["This website sets no advertising or tracking cookies. It only uses the browser storage it needs for saved homes and the comparison."],
  },
];

export default function PrivacyPage() {
  const path = crumbs({ label: "Privacy" });
  return (
    <>
      <PageIntro path={path} title="Privacy notice" lead="We use what you send us to answer you, and for nothing else. Your saved homes never leave your browser." updated />
      <div className="wrap pb-20 md:pb-32">
        {SECTIONS.map((s) => (
          <section key={s.h} aria-label={s.h} className="grid gap-x-12 gap-y-3 border-t border-line py-8 lg:grid-cols-12">
            <h2 className="t-h3 lg:col-span-4">{s.h}</h2>
            <div className="flex max-w-[66ch] flex-col gap-3 lg:col-span-8">
              {s.p.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
      <JsonLd data={pageGraph({ ...META, name: META.title, crumbs: path })} />
    </>
  );
}
