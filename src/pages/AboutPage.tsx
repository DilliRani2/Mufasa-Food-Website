import { Heart, Leaf, Users, Smile } from "lucide-react";
import interiorImg from "@/assets/restaurant-interior.jpg";
import SEO from "@/components/SEO";

const values = [
  { icon: Heart, title: "Quality First", desc: "We believe every dish should start with premium ingredients and careful preparation." },
  { icon: Leaf, title: "Fresh & Natural", desc: "Our menu is built around balance, freshness, and thoughtful choices." },
  { icon: Users, title: "Customer First", desc: "Every order is handled with responsive service and care." },
  { icon: Smile, title: "Warm Hospitality", desc: "A welcoming experience designed to make every visit enjoyable." },
];

const AboutPage = () => {
  return (
    <div>
      <SEO
        title="About Mufasa Food"
        description="Learn more about Mufasa Food, our values, and the care we bring to every meal."
        path="/about"
      />
      <section className="container py-12 max-w-4xl">
        <h1 className="text-4xl font-display font-bold text-center mb-3">About Mufasa Food</h1>
        <p className="text-muted-foreground text-center mb-10 max-w-2xl mx-auto">
          Fresh food, thoughtful details, and a welcoming atmosphere for every guest.
        </p>

        <div className="rounded-2xl overflow-hidden mb-10">
          <img src={interiorImg} alt="Mufasa Food interior" loading="lazy" width={1200} height={800} className="w-full h-64 md:h-96 object-cover" />
        </div>

        <div className="prose prose-lg max-w-none text-muted-foreground space-y-4 mb-12">
          <p>
            Mufasa Food brings together quality ingredients, thoughtful menu design, and dependable service to create a memorable dining experience.
          </p>
          <p>
            Our goal is simple: provide fresh, well-crafted food that feels satisfying, balanced, and easy to enjoy.
          </p>
          <p>
            Whether you are looking for a quick bite, a curated menu, or a dependable place to gather, Mufasa Food is here to make every meal feel special.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {values.map((v) => (
            <div key={v.title} className="flex gap-4 p-5 rounded-xl bg-card border border-border">
              <div className="h-10 w-10 rounded-full bg-warm-orange-light flex items-center justify-center shrink-0">
                <v.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h2 className="font-semibold text-foreground mb-1 text-base">{v.title}</h2>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
