import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Phone } from "lucide-react";

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export function ContactSection() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    message: "",
  });
  
  const { toast } = useToast();

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message Sent!",
        description: "Thank you for your message! We will get back to you soon.",
      });
      setFormData({ name: "", email: "", message: "" });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
      console.error("Contact form error:", error);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({
        title: "Validation Error",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
      return;
    }

    contactMutation.mutate(formData);
  };

  const handleInputChange = (field: keyof ContactFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contact" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="heading-font text-4xl md:text-5xl font-bold mb-4">
            Let's Plan Your Event
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to create an unforgettable experience? Get in touch with us today.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="contact-form">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-2 text-lg">
                <Phone className="h-5 w-5 text-primary" />
                <span className="text-primary font-semibold">📞 0321-4196992</span>
              </div>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="bg-input border-2 border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:shadow-gold h-12"
                  required
                />
                <Input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="bg-input border-2 border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:shadow-gold h-12"
                  required
                />
              </div>
              
              <Textarea
                placeholder="Tell us about your event vision..."
                value={formData.message}
                onChange={(e) => handleInputChange("message", e.target.value)}
                className="bg-input border-2 border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:shadow-gold min-h-32 resize-none"
                required
              />
              
              <div className="text-center">
                <Button
                  type="submit"
                  className="btn-gold-filled"
                  disabled={contactMutation.isPending}
                >
                  {contactMutation.isPending ? "Sending..." : "Send Message"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
