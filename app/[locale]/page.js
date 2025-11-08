import { Benefits } from "@/components/home/benefits";
import { Hero } from "@/components/home/hero";
import { Path } from "@/components/home/path";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Hero />
      <Path />
      <Benefits />
    </main>
  );
}
