import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Heart, Leaf, Shield, Users } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-28 pb-16 px-4 hero-gradient">
        <div className="container mx-auto text-center">
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-4">
            About Us
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Natural health care for women, through seed cycling and mindful nutrition
          </p>
        </div>
      </section>

      <section className="py-16 px-4 section-cream">
        <div className="container mx-auto max-w-4xl">
          <div className="card-warm rounded-3xl p-8 md:p-12 mb-12">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-6">
              Who We Are
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              <strong className="text-foreground">NHC Natural Health Care Services</strong> is
              dedicated to supporting women’s wellness with natural, evidence-based options. We
              believe in the power of food as medicine and the wisdom of traditional practices
              like seed cycling, combined with modern understanding of hormones and cycles.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our seed cycling laddus are made in Hyderabad with care. We use only natural
              ingredients—flaxseeds, pumpkin seeds, sesame seeds, and sunflower seeds—in a
              tasty, easy-to-enjoy format so you can support your cycle every day.
            </p>
          </div>

          <h2 className="font-heading text-2xl font-bold text-foreground mb-6 text-center">
            What We Stand For
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="card-warm p-6 flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-wellness-green/15 flex items-center justify-center flex-shrink-0">
                <Leaf className="w-6 h-6 text-wellness-green" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                  Natural First
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  No artificial additives. Only whole seeds and wholesome ingredients you can trust.
                </p>
              </div>
            </div>
            <div className="card-warm p-6 flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-wellness-pink/20 flex items-center justify-center flex-shrink-0">
                <Heart className="w-6 h-6 text-wellness-pink" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                  Women at the Center
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Our products are designed for menstrual health, hormone balance, and overall well-being.
                </p>
              </div>
            </div>
            <div className="card-warm p-6 flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-wellness-yellow/30 flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-wellness-green" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                  Safe & Transparent
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  We share how seed cycling works and how to use our laddus so you can make informed choices.
                </p>
              </div>
            </div>
            <div className="card-warm p-6 flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-wellness-green-light/50 flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6 text-wellness-green" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                  Community
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  We’re here to support you on your journey—through product, information, and care.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-muted-foreground">
              Have questions?{" "}
              <a href="/contact-us" className="font-semibold text-wellness-green hover:underline">
                Get in touch
              </a>
              .
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default About;
