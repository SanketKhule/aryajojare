import { Contact } from "./Contact";
import { Doors } from "./Doors";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Skills } from "./Skills";
import { Story } from "./Story";
import { Work } from "./Work";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Doors />
        <Story />
        <Work />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
