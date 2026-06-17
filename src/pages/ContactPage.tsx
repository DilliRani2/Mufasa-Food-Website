import { Phone, MapPin, Clock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import LeadForm from "@/components/LeadForm";
import SEO from "@/components/SEO";

const ContactPage = () => {
  return (
    <div className="container py-12 max-w-4xl">
      <SEO
        title="Contact Mufasa Food"
        description="Reach out for menu questions, bookings, and general inquiries. We’re happy to help with your next visit."
        path="/contact"
      />
      <h1 className="text-4xl font-display font-bold text-center mb-3">Contact Us</h1>
      <p className="text-muted-foreground text-center mb-10">We’d love to hear from you.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div className="space-y-6">
          <div className="flex gap-4 items-start">
            <div className="h-10 w-10 rounded-full bg-warm-orange-light flex items-center justify-center shrink-0">
              <Mail className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground text-base">Email</h2>
              <a href="mailto:contact@mufasafood.com" className="text-primary font-bold text-lg hover:underline">contact@mufasafood.com</a>
              <p className="text-sm text-muted-foreground">Send us a message anytime</p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="h-10 w-10 rounded-full bg-warm-orange-light flex items-center justify-center shrink-0">
              <Phone className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground text-base">Phone</h2>
              <a href="tel:+15552345678" className="text-primary font-bold text-lg hover:underline">+1 (555) 234-5678</a>
              <p className="text-sm text-muted-foreground">Call us to plan your visit</p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="h-10 w-10 rounded-full bg-warm-orange-light flex items-center justify-center shrink-0">
              <MapPin className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground text-base">Location</h2>
              <p className="text-muted-foreground">123 Culinary Avenue, Food District, New York, NY 10001</p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="h-10 w-10 rounded-full bg-warm-orange-light flex items-center justify-center shrink-0">
              <Clock className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground text-base">Hours</h2>
              <p className="text-muted-foreground">Monday – Friday</p>
              <p className="text-foreground font-medium">9:00 AM – 6:00 PM</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Button variant="hero" size="lg" asChild>
              <a href="mailto:contact@mufasafood.com">
                <Mail className="h-5 w-5" /> Email Us
              </a>
            </Button>
            <Button variant="hero-outline" size="lg" asChild>
              <a href="tel:+15552345678">
                <Phone className="h-5 w-5" /> Call Now
              </a>
            </Button>
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border p-6">
          <h2 className="text-xl font-display font-bold mb-4">Send us a message</h2>
          <LeadForm />
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
