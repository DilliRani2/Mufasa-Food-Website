import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const LeadForm = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast({ title: "Please fill in your name and phone number", variant: "destructive" });
      return;
    }
    toast({ title: "Thank you! We'll get back to you shortly 🎉" });
    setForm({ name: "", phone: "", message: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        aria-label="Your name"
        placeholder="Your Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        className="bg-background"
        maxLength={100}
      />
      <Input
        aria-label="Phone number"
        placeholder="Phone Number"
        type="tel"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
        className="bg-background"
        maxLength={15}
      />
      <Textarea
        aria-label="Message"
        placeholder="Message (optional)"
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        className="bg-background"
        rows={3}
        maxLength={500}
      />
      <Button variant="hero" className="w-full" type="submit" size="lg">
        Send Message
      </Button>
    </form>
  );
};

export default LeadForm;
