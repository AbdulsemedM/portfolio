import "./layers.css";
import { Header } from "@/components/layers/Header";
import { World } from "@/components/layers/World";
import { Opening } from "@/components/layers/Opening";
import { Apps } from "@/components/layers/Apps";
import { About } from "@/components/layers/About";
import { Contact } from "@/components/layers/Contact";
import { Products } from "@/components/layers/Products";
import { Logic } from "@/components/layers/Logic";
import { Records } from "@/components/layers/Records";
import { Sites } from "@/components/layers/Sites";

export default function Home() {
  return (
    <div className="layers">
      <noscript><style>{".opening-still,.closing-still{display:block!important}"}</style></noscript>
      <Header />
      <main>
        <World>
          <Opening />
          <Apps />
        </World>
        <Sites />
        <Logic />
        <Records />
        <div className="light">
          <Products />
          <About />
        </div>
        <Contact />
      </main>
    </div>
  );
}
