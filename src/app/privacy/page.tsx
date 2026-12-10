import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { PageIntro } from "@/components/page/PageIntro";

export const metadata = pageMeta({
  title: "Privacy notice",
  description: `How ${site.developer.name} handles the personal data you send through the ${site.name} website.`,
  path: "/privacy",
});

const SECTIONS: { h: string; p: string[] }[] = [
  {
    h: "Who we are",
    p: [`${site.developer.name} runs this website and is responsible for the personal data you send through it. You can reach us at ${site.email.toLowerCase()} or ${site.phone.display}.`],
  },
  {
    h: "What we collect",
    p: [
      "When you fill in a form we receive your name, phone number and, if you give it, your e-mail address and a comment. We also note which page and apartment the request came from.",
      "Your favourites and comparison list are stored only in your own browser (local storage) and are never sent to us.",
    ],
  },
  {
    h: "Why we use it",
    p: ["Only to answer your request: to call you back, send plans and prices, book a visit or prepare an offer. We do not sell your data and do not use it for unrelated advertising."],
  },
  {
    h: "How long we keep it",
    p: ["Requests that do not lead to a purchase are deleted after 12 months. If you buy an apartment, we keep the data for as long as the law requires for the contract."],
  },
  {
    h: "Your rights",
    p: ["You can ask us at any time to see, correct or delete your data, or to stop contacting you. Write to the e-mail address above and we will reply within 30 days."],
  },
  {
    h: "Cookies",
    p: ["The website uses only the storage it needs to work. We do not set advertising or tracking cookies."],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageIntro crumbs={[{ href: "/", label: "Main" }, { label: "Privacy" }]} title="Privacy notice" lead={`This notice explains what happens to the data you send through the ${site.name} website.`} />
      <section className="wrap pb-20 md:pb-28">
        <div className="max-w-[720px]">
          {SECTIONS.map((s) => (
            <div key={s.h} className="border-t border-ash-12 py-8">
              <h2 className="t-h3">{s.h}</h2>
              {s.p.map((t) => (
                <p key={t} className="t-body mt-4 !text-[14px] xl:!text-[16px]">
                  {t}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
