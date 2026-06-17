import { Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const StickyCTA = () => {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3">
      <Button
        variant="whatsapp"
        size="icon"
        className="h-14 w-14 rounded-full shadow-xl"
        asChild
      >
        <a
          href="mailto:contact@mufasafood.com"
          aria-label="Email Mufasa Food"
        >
          <Mail className="h-6 w-6" />
        </a>
      </Button>

      <Button
        variant="hero"
        size="icon"
        className="h-14 w-14 rounded-full shadow-xl animate-pulse-glow"
        asChild
      >
        <a href="tel:+15552345678" aria-label="Call now">
          <Phone className="h-6 w-6" />
        </a>
      </Button>
    </div>
  );
};

export default StickyCTA;
