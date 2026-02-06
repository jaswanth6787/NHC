import { Check, X } from "lucide-react";

const comparisons = [
  {
    feature: "100% Natural Ingredients",
    our: true,
    other: false,
  },
  {
    feature: "No Artificial Preservatives",
    our: true,
    other: false,
  },
  {
    feature: "Doctor-Friendly Formula",
    our: true,
    other: false,
  },
  {
    feature: "Tasty & Enjoyable",
    our: true,
    other: false,
  },
  {
    feature: "Easy to Digest",
    our: true,
    other: false,
  },
  {
    feature: "Traditional Ayurvedic Base",
    our: true,
    other: false,
  },
  {
    feature: "No Side Effects",
    our: true,
    other: false,
  },
  {
    feature: "Sustainable & Eco-Friendly",
    our: true,
    other: false,
  }
];

export function WhyChooseSection() {
  return (
    <section className="py-20 wellness-gradient">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
            Why Choose Our Laddus?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Unlike synthetic supplements or processed snacks, our laddus offer a natural, delicious approach to hormone balance
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="card-warm rounded-3xl p-4 md:p-8 border-wellness-green/10">
            <div className="hidden md:grid md:grid-cols-3 gap-8 mb-8 pb-4 border-b border-border/60">
              <div className="text-center">
                <h3 className="font-heading text-xl font-semibold text-foreground">
                  Features
                </h3>
              </div>
              <div className="text-center">
                <h3 className="font-heading text-xl font-semibold text-wellness-green">
                  Our Laddus
                </h3>
              </div>
              <div className="text-center">
                <h3 className="font-heading text-xl font-semibold text-muted-foreground">
                  Other Products
                </h3>
              </div>
            </div>

            <div className="md:hidden space-y-3 mb-6">
              {comparisons.map((item, index) => (
                <div key={index} className="flex items-center justify-between card-warm rounded-xl p-4 border-wellness-green/10">
                  <div className="text-foreground font-medium text-sm flex-1">
                    {item.feature}
                  </div>
                  <Check className="w-5 h-5 text-wellness-green flex-shrink-0" />
                </div>
              ))}
            </div>

            <div className="hidden md:block space-y-0">
              {comparisons.map((item, index) => (
                <div key={index} className="grid md:grid-cols-3 gap-8 items-center py-4 border-b border-border/50 last:border-b-0">
                  <div className="text-foreground font-medium">
                    {item.feature}
                  </div>
                  <div className="flex justify-center">
                    <div className="w-8 h-8 rounded-full bg-wellness-green/15 flex items-center justify-center">
                      <Check className="w-5 h-5 text-wellness-green" />
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <X className="w-5 h-5 text-muted-foreground/70" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}