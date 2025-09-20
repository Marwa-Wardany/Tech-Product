import Hero from "./Components/Hero";
import Features from "./Components/Features";
import Testimonials from "./Components/Testimonials";
import Pricing from "./Components/Pricing";
import CTA from "./Components/CTA";

function App() {
  return (
    <div className="font-sans text-gray-800">
      <Hero />
      <Features />
      <Testimonials />
      <Pricing />
      <CTA />
    </div>
  );
}

export default App;

