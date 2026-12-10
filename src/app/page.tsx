import streets from "@/assets/photos/streets.jpg";
import horizon from "@/assets/photos/horizon.jpg";
import { Hero } from "@/components/home/Hero";
import { Goal } from "@/components/home/Goal";
import { Genplan } from "@/components/home/Genplan";
import { FloorPlans } from "@/components/home/FloorPlans";
import { Banner } from "@/components/home/Banner";
import { FutureHome } from "@/components/home/FutureHome";
import { Showcase } from "@/components/home/Showcase";
import { Infrastructure } from "@/components/home/Infrastructure";
import { About } from "@/components/home/About";
import { Progress } from "@/components/home/Progress";
import { MortgageTeaser } from "@/components/home/MortgageTeaser";
import { Contacts } from "@/components/home/Contacts";
import { FaqList } from "@/components/page/FaqList";
import { SectionHead } from "@/components/page/SectionHead";
import { JsonLd } from "@/components/seo/JsonLd";
import { HOME_FAQ } from "@/lib/content/faq";
import { residence } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import Link from "next/link";

export const metadata = {
  ...pageMeta({ title: site.name, description: site.description, path: "/" }),
  title: { absolute: `${site.name} – lakeside apartments in ${site.location.city}` },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Goal />
      <Genplan />
      <FloorPlans />
      <Banner />
      <FutureHome />
      <Showcase
        id="streets"
        image={streets}
        position="50% 70%"
        title="Streets made for walking"
        alt="A pedestrian boulevard between the houses with young trees, benches and cyclists"
        items={[
          { title: "Car-free courtyards", text: "Cars stay in the underground car park; courtyards are for children, gardens and neighbours." },
          { title: "Safe after dark", text: "Paths, playgrounds and entrances are lit and watched by cameras linked to a 24/7 concierge." },
          { title: "Step-free everywhere", text: "Ground-level entrances and lifts to the car park make every route easy with a pram or a wheelchair." },
          { title: "Shops downstairs", text: "A café, a bakery, a pharmacy and a grocery store – without crossing a single road." },
        ]}
      />
      <Infrastructure />
      <Showcase
        id="building"
        image={horizon}
        position="50% 60%"
        title="Built to stay quiet and warm"
        alt="Meadows and the horizon at sunset near Blue Lake"
        items={[
          { title: "Brick and stone", text: "Brick and fibre-cement facades on a reinforced concrete frame – materials that age well." },
          { title: "Quiet inside", text: "Thick walls between apartments and triple glazing keep traffic and neighbours out." },
          { title: "Low running costs", text: "Heat-recovery ventilation, LED lighting in common areas and smart meters cut utility bills." },
          { title: "Light from two sides", text: "Ceilings up to 3.05 m, tall windows and corner layouts fill rooms with daylight." },
        ]}
      />
      <About />
      <Progress />
      <MortgageTeaser />
      <section className="wrap section-y" aria-labelledby="home-faq">
        <SectionHead
          id="home-faq"
          title="Questions & answers"
          text={`The short version of what buyers ask us about ${site.name}.`}
          action={
            <Link href="/faq" className="btn btn-line btn-sm">
              All questions
            </Link>
          }
        />
        <FaqList items={HOME_FAQ} schemaPath="/" open={1} />
      </section>
      <Contacts />
      <JsonLd data={residence()} />
    </>
  );
}
