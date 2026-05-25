import { InteractiveGrid } from "@/components/InteractiveGrid";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";

export default function Page() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden">
      <InteractiveGrid />
      <Nav />
      <Hero />
    </main>
  );
}
