import Image from "next/image";
import { SCENES, type SceneName } from "@/lib/scenes";

/** A drawing from lib/scenes.ts as a picture. `eager` is for a scene at the top of a page. */
export function Scene({ name, alt = "", className, eager }: { name: SceneName; alt?: string; className?: string; eager?: boolean }) {
  const { w, h } = SCENES[name];
  return <Image src={`/scenes/${name}.svg`} width={w} height={h} alt={alt} unoptimized className={className} {...(eager ? { loading: "eager", fetchPriority: "high" } : { loading: "lazy" })} />;
}
