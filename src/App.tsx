import { SimpleHero } from "./components/SimpleHero";
import { ProjectPortfolio } from "./components/ProjectPortfolio";
import { Contributors } from "./components/Contributors";
import { SimpleFooter } from "./components/SimpleFooter";

export default function App() {
  return (
    <div className="min-h-screen">
      <SimpleHero />
      {/* <ProjectPortfolio /> */}
      <Contributors />
      <SimpleFooter />
    </div>
  );
}
