import "./layers.css";
import { Header } from "@/components/layers/Header";
import { World } from "@/components/layers/World";
import { Opening } from "@/components/layers/Opening";
import { Apps } from "@/components/layers/Apps";
import { Logic } from "@/components/layers/Logic";
import { Records } from "@/components/layers/Records";
import { Sites } from "@/components/layers/Sites";

export default function Home() {
  return (
    <div className="layers">
      <noscript><style>{".opening-still{display:block!important}"}</style></noscript>
      <Header />
      <main>
        <World>
          <Opening />
          <Apps />
        </World>
        <Sites />
        <Logic />
        <Records />
      </main>
    </div>
  );
}
