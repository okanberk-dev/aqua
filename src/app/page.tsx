import comfort from "@/assets/photos/comfort-and-safety.jpg";
import technologies from "@/assets/photos/technologies.jpg";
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
        id="comfort"
        image={comfort}
        title="Comfort and safety"
        alt="Comfort and safety: a pedestrian boulevard with trees, benches and cyclists between the houses"
        items={[
          { title: "Closed courtyards", text: "Courtyards without cars, with entry for residents only." },
          { title: "24/7 security", text: "Video surveillance of entrances, courtyards and parking, connected to the dispatch service." },
          { title: "Barrier-free", text: "Entrances at ground level and step-free routes for strollers and wheelchairs." },
          { title: "Lighting design", text: "Paths, playgrounds and facades are lit, so evening walks feel safe." },
        ]}
      />
      <Infrastructure />
      <Showcase
        id="technologies"
        image={technologies}
        title="Latest technologies and contemporary architectural solutions"
        alt="Latest technologies and contemporary architectural solutions: a green hilltop meadow at sunset"
        items={[
          { title: "Monolithic frame", text: "Reinforced concrete frame and ventilated facades with natural stone." },
          { title: "Smart home ready", text: "Remote meter reading, smart intercom and access via the residents’ app." },
          { title: "Energy efficient", text: "Heat recovery ventilation and insulated glazing reduce utility bills." },
          { title: "Panoramic windows", text: "Ceilings up to 3 m and tall windows fill rooms with daylight." },
        ]}
      />
      <About />
      <Progress />
      <MortgageTeaser />
      <Contacts />
    </>
  );
}
