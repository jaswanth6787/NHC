import { Button } from "@/components/Button";
import heroLaddus from "@/assets/phase_1_2.png";

export function HeroSection() {
  const scrollToChecker = () => {
    const element = document.getElementById('cycle-phase-checker');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center hero-gradient overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/30 to-white/50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,hsl(var(--wellness-pink)/0.25),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_80%_80%,hsl(var(--wellness-yellow)/0.2),transparent)]" />

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight tracking-tight">
                Seed Cycling Laddus
              </h1>
              <p className="font-heading text-2xl md:text-3xl font-medium bg-gradient-to-r from-wellness-green to-wellness-green/80 bg-clip-text text-transparent">
                Natural Hormone Balance for Women
              </p>
              <p className="text-xl md:text-2xl text-muted-foreground font-light">
                ✨ Balance your hormones naturally with every bite.
              </p>
            </div>
            <div className="hidden lg:flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="hero" onClick={scrollToChecker}>
                Order Your Laddus Now
              </Button>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center lg:justify-end gap-8">
            <div className="relative animate-float">
              <div className="absolute -inset-6 bg-gradient-to-r from-wellness-pink/25 via-wellness-yellow/25 to-wellness-green-light/30 rounded-[2rem] blur-2xl" />
              <img
                src={heroLaddus}
                alt="Phase I and Phase II Seed Cycling Laddus for natural hormone balance"
                className="relative w-full max-w-2xl h-auto object-contain drop-shadow-2xl"
              />
            </div>
            <div className="flex lg:hidden w-full justify-center">
              <Button variant="hero" className="w-full sm:w-auto" onClick={scrollToChecker}>
                Order Your Laddus Now
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-24 left-12 w-24 h-24 bg-wellness-pink/25 rounded-full blur-2xl animate-pulse" />
      <div className="absolute bottom-24 right-12 w-40 h-40 bg-wellness-yellow/20 rounded-full blur-2xl animate-pulse [animation-delay:1s]" />
      <div className="absolute top-1/2 left-0 w-32 h-32 bg-wellness-green-light/30 rounded-full blur-2xl" />
    </section>
  );
}