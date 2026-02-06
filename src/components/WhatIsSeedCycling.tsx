import cycleInfographic from "@/assets/cycle_infographic.png";

export function WhatIsSeedCycling() {
  return (
    <section className="py-20 section-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
            What is Seed Cycling?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Seed cycling is a natural method that supports hormonal balance by consuming specific seeds during different phases of the menstrual cycle.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-wellness-green-light/20 rounded-3xl blur-xl" />
              <img
                src={cycleInfographic}
                alt="28-day menstrual cycle showing Phase I (Day 1-14) and Phase II (Day 15-28)"
                className="relative w-full max-w-lg h-auto shadow-card rounded-2xl border border-white/60"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="card-warm p-6 border-l-4 border-wellness-green">
              <h3 className="font-heading text-2xl font-semibold text-wellness-green mb-3">
                Phase I: Days 1-14
              </h3>
              <p className="text-lg text-foreground leading-relaxed">
                During your follicular phase, flaxseeds and pumpkin seeds help support estrogen production and healthy ovulation.
              </p>
            </div>

            <div className="card-warm p-6 border-l-4 border-wellness-pink">
              <h3 className="font-heading text-2xl font-semibold text-foreground mb-3">
                Phase II: Days 15-28
              </h3>
              <p className="text-lg text-foreground leading-relaxed">
                During your luteal phase, sesame seeds and sunflower seeds help support progesterone production and reduce PMS symptoms.
              </p>
            </div>

            <div className="card-warm p-6 bg-gradient-to-br from-wellness-yellow/30 to-wellness-cream">
              <p className="text-lg text-foreground font-medium">
                Our laddus turn healthy seeds into a tasty treat you'll actually look forward to every day.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}