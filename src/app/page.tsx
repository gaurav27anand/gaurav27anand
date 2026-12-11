import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Impact } from "@/components/impact";
import { Work } from "@/components/work";
import { Journey } from "@/components/journey";
import { Stack } from "@/components/stack";
import { Writing } from "@/components/writing";
import { Beyond } from "@/components/beyond";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Impact />
      <Work />
      <Journey />
      <Stack />
      <Writing />
      <Beyond />
      <Contact />
    </>
  );
}
