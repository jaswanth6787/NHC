import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/Button";
import { Check, Leaf, Sun, Moon } from "lucide-react";
import phase1Product from "@/assets/phase_1_transprant.png";
import phase2Product from "@/assets/Phase_2_transprant.png";

const Products = () => {
  const scrollToOrder = () => {
    window.location.href = "/#cycle-phase-checker";
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-28 pb-16 px-4 hero-gradient">
        <div className="container mx-auto text-center">
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-4">
            Our Products
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Natural seed cycling laddus to support hormone balance through your cycle
          </p>
        </div>
      </section>

      <section className="py-16 px-4 section-cream">
        <div className="container mx-auto max-w-5xl">
          <div className="grid md:grid-cols-2 gap-10">
            {/* Phase I */}
            <div className="card-warm rounded-3xl p-8 text-center border-wellness-yellow/40 bg-gradient-to-b from-wellness-yellow/15 to-white/90">
              <div className="relative inline-block mb-6">
                <div className="absolute -inset-3 bg-wellness-yellow/30 rounded-full blur-xl" />
                <img
                  src={phase1Product}
                  alt="Phase I Laddu"
                  className="relative w-48 h-48 mx-auto object-contain"
                />
              </div>
              <div className="flex items-center justify-center gap-2 mb-3">
                <Sun className="w-5 h-5 text-wellness-green" />
                <span className="text-sm font-semibold uppercase tracking-wide text-wellness-green">
                  Follicular Phase
                </span>
              </div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-2">
                Phase I Laddu
              </h2>
              <p className="text-muted-foreground mb-4">
                Flaxseeds & pumpkin seeds for Days 1–14. Supports healthy estrogen and ovulation.
              </p>
              <ul className="text-left space-y-2 text-foreground mb-6 max-w-xs mx-auto">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-wellness-green flex-shrink-0" />
                  Supports estrogen balance
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-wellness-green flex-shrink-0" />
                  Beneficial for PCOD/PCOS
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-wellness-green flex-shrink-0" />
                  Rich in omega-3 & lignans
                </li>
              </ul>
              <div className="text-3xl font-bold text-wellness-green mb-6">₹390</div>
              <Button variant="wellness" size="lg" onClick={scrollToOrder}>
                Order Now
              </Button>
            </div>

            {/* Phase II */}
            <div className="card-warm rounded-3xl p-8 text-center border-wellness-pink/40 bg-gradient-to-b from-wellness-pink/20 to-white/90">
              <div className="relative inline-block mb-6">
                <div className="absolute -inset-3 bg-wellness-pink/25 rounded-full blur-xl" />
                <img
                  src={phase2Product}
                  alt="Phase II Laddu"
                  className="relative w-52 h-52 mx-auto object-contain"
                />
              </div>
              <div className="flex items-center justify-center gap-2 mb-3">
                <Moon className="w-5 h-5 text-wellness-pink" />
                <span className="text-sm font-semibold uppercase tracking-wide text-wellness-pink">
                  Luteal Phase
                </span>
              </div>
              <h2 className="font-heading text-2xl font-bold text-foreground mb-2">
                Phase II Laddu
              </h2>
              <p className="text-muted-foreground mb-4">
                Sesame & sunflower seeds for Days 15–28. Supports progesterone and eases PMS.
              </p>
              <ul className="text-left space-y-2 text-foreground mb-6 max-w-xs mx-auto">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-wellness-green flex-shrink-0" />
                  Supports progesterone
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-wellness-green flex-shrink-0" />
                  Reduces PMS & mood swings
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-wellness-green flex-shrink-0" />
                  Vitamin E & antioxidants
                </li>
              </ul>
              <div className="text-3xl font-bold text-wellness-green mb-6">₹390</div>
              <Button variant="wellness" size="lg" onClick={scrollToOrder}>
                Order Now
              </Button>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-muted-foreground">
            <span className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-wellness-green" />
              100% Natural
            </span>
            <span className="flex items-center gap-2">
              <Check className="w-5 h-5 text-wellness-green" />
              Free shipping on orders above ₹999
            </span>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Products;
