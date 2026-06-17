import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Phone, Star, UtensilsCrossed, Coffee, Car, Clock, Users } from "lucide-react";
import SEO from "@/components/SEO";

import heroFood from "@/assets/hero-food.jpg";
import dishPasta from "@/assets/dish-pasta.jpg";
import dishFriedRice from "@/assets/dish-friedrice.jpg";
import dishCoffee from "@/assets/dish-coffee.jpg";
import dishOmelette from "@/assets/dish-omelette.jpg";

const popularDishes = [
  { name: "Creamy Pasta", price: "₹220", image: dishPasta },
  { name: "Egg Fried Rice", price: "₹180", image: dishFriedRice },
  { name: "Filter Coffee", price: "₹60", image: dishCoffee },
  { name: "Bread Omelette", price: "₹120", image: dishOmelette },
];

const facilities = [
  { icon: UtensilsCrossed, title: "Dine-In", desc: "Comfortable seating for a relaxed meal" },
  { icon: Users, title: "Family Friendly", desc: "A warm and welcoming space for all ages" },
  { icon: Car, title: "Easy Parking", desc: "Convenient parking for guests" },
  { icon: Coffee, title: "Scenic Ambience", desc: "A cozy setting for casual dining" },
];

const Index = () => {
  return (
    <div>
      <SEO
        title="Mufasa Food — Fresh Dining Experience"
        description="Discover fresh flavors, thoughtful service, and a welcoming atmosphere at Mufasa Food."
        path="/"
      />
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroFood} alt="Mufasa Food spread" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-foreground/60" />
        </div>
        <div className="relative container py-20 md:py-32 text-center">
          <div className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm text-primary-foreground mb-6">
            <Clock className="h-4 w-4" />
            <span>Monday – Friday · 9:00 AM – 6:00 PM</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-primary-foreground mb-4 leading-tight">
            Fresh Flavors,<br />Everyday Comfort
          </h1>
          <p className="text-primary-foreground/85 text-lg md:text-xl mb-8 max-w-xl mx-auto">
            Signature plates, classic favorites, and a warm atmosphere designed for sharing and relaxing.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="lg" className="text-base px-8" asChild>
              <Link to="/menu">
                <UtensilsCrossed className="h-5 w-5" />
                View Menu
              </Link>
            </Button>
            <Button variant="hero-outline" size="lg" className="text-base px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-foreground" asChild>
              <Link to="/contact">
                <Phone className="h-5 w-5" />
                Contact Us
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-card border-b border-border">
        <div className="container py-6 flex flex-wrap items-center justify-center gap-8 text-center">
          <div className="flex items-center gap-2">
            <Star className="h-5 w-5 text-accent fill-accent" />
            <span className="font-semibold text-foreground">4.3 Rating</span>
          </div>
          <div className="text-muted-foreground">❤️ Loved by 500+ guests</div>
          <div className="text-muted-foreground">🌿 Fresh daily menu</div>
          <div className="text-muted-foreground">₹200–400 avg meal</div>
        </div>
      </section>

      {/* Signature Dishes */}
      <section className="container py-16">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-3">Our Signature Dishes</h2>
        <p className="text-muted-foreground text-center mb-10">A few favorites from our daily menu</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {popularDishes.map((dish) => (
            <div key={dish.name} className="group rounded-xl overflow-hidden bg-card border border-border hover:shadow-lg transition-shadow">
              <div className="aspect-square overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  width={640}
                  height={640}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-3 md:p-4">
                <h3 className="font-semibold text-foreground text-sm md:text-base">{dish.name}</h3>
                <span className="text-primary font-bold text-sm">{dish.price}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Button variant="hero" size="lg" asChild>
            <Link to="/menu">
              <UtensilsCrossed className="h-5 w-5" /> Explore Our Dishes
            </Link>
          </Button>
        </div>
      </section>

      {/* Restaurant Facilities */}
      <section className="bg-card py-16">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-3">A Place Made to Linger</h2>
          <p className="text-muted-foreground text-center mb-10">Everything you need for a comfortable meal</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {facilities.map((item) => (
              <div key={item.title} className="text-center p-6 rounded-xl bg-background border border-border">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-warm-orange-light mb-4">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Us */}
      <section className="bg-gradient-warm py-16">
        <div className="container max-w-2xl text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-3">Visit Us Today</h2>
          <p className="text-primary-foreground/85 mb-2">
            123 Culinary Avenue, Food District
          </p>
          <p className="text-primary-foreground/70 text-sm mb-8">
            Monday – Friday · 9:00 AM – 6:00 PM
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero-outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-foreground" asChild>
              <Link to="/contact">
                <Phone className="h-5 w-5" /> Contact Us
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
