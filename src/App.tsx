import { SimpleHero } from "./components/SimpleHero";
import { Manifesto } from "./components/Manifesto";
import { Contributors } from "./components/Contributors";
import { SimpleFooter } from "./components/SimpleFooter";

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505]">
      <SimpleHero />
      <Manifesto />
      <Contributors />
      <SimpleFooter />
    </div>
  );
}
