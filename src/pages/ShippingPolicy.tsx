import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Truck, MapPin, Clock } from "lucide-react";

const ShippingPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 pt-28 pb-16 max-w-4xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-wellness-green/15 rounded-full mb-4">
            <Truck className="w-8 h-8 text-wellness-green" />
          </div>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
            Shipping Policy
          </h1>
          <p className="text-muted-foreground">
            Last updated: {new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>

        <div className="card-warm rounded-2xl p-8 md:p-12 space-y-8">
          <section className="space-y-4">
            <h2 className="font-heading text-xl font-semibold text-foreground flex items-center gap-2">
              <MapPin className="w-5 h-5 text-wellness-green" />
              Delivery Area
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We currently deliver only within <strong className="text-foreground">Hyderabad</strong> and
              surrounding areas. We are working to expand to more cities soon.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-heading text-xl font-semibold text-foreground flex items-center gap-2">
              <Clock className="w-5 h-5 text-wellness-green" />
              Processing & Delivery Time
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Orders are typically processed within 1–2 business days. Delivery usually takes 2–5
              business days within Hyderabad, depending on your location. You will receive
              updates via WhatsApp or phone.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-heading text-xl font-semibold text-foreground">
              Free Shipping
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Free shipping is available on orders above <strong className="text-foreground">₹999</strong>.
              For orders below this amount, a nominal delivery charge may apply.
            </p>
          </section>

          <p className="text-sm text-muted-foreground pt-4">
            For questions about shipping, please{" "}
            <a href="/contact-us" className="text-wellness-green font-medium hover:underline">
              contact us
            </a>
            .
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ShippingPolicy;
