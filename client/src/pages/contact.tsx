import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Phone, Mail, MapPin, Clock, Calendar, Users, Sparkles } from "lucide-react";

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: ["0321-4196992", "Available 24/7"],
    description: "Call us anytime for immediate assistance"
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@eventora.com", "Response within 2 hours"],
    description: "Send us your inquiries and requirements"
  },
  {
    icon: MapPin,
    title: "Office",
    details: ["123 Luxury Avenue", "Downtown Business District"],
    description: "Visit our showroom to see our work"
  },
  {
    icon: Clock,
    title: "Hours",
    details: ["Mon-Fri: 9AM-6PM", "Weekends: By Appointment"],
    description: "We're here when you need us"
  }
];

const eventTypes = [
  { icon: Sparkles, title: "Corporate Events", description: "Professional events that enhance your brand" },
  { icon: Users, title: "Weddings", description: "Your perfect day, beautifully orchestrated" },
  { icon: Calendar, title: "Private Parties", description: "Personal celebrations made extraordinary" },
  { icon: Phone, title: "Charity Galas", description: "Meaningful events that make a difference" }
];

export default function Contact() {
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
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-background to-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="heading-font text-4xl md:text-6xl font-bold mb-6">
              Get In Touch
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Ready to plan your perfect event? We'd love to hear from you and discuss how we can make your vision come to life.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <div key={index} className="text-center p-6 bg-secondary rounded-2xl hover:bg-accent transition-colors duration-300">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <info.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="heading-font text-xl font-semibold mb-3">{info.title}</h3>
                <div className="space-y-1 mb-2">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-foreground font-medium">{detail}</p>
                  ))}
                </div>
                <p className="text-muted-foreground text-sm">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Form */}
            <div>
              <h2 className="heading-font text-4xl font-bold mb-6">
                Let's Plan Your Event
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Share your event vision with us and we'll create a customized proposal that brings your dreams to life.
              </p>
              
              <div className="contact-form">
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
                    placeholder="Tell us about your event vision, date, expected guests, and any specific requirements..."
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    className="bg-input border-2 border-border text-foreground placeholder:text-muted-foreground focus:border-primary focus:shadow-gold min-h-32 resize-none"
                    required
                  />
                  
                  <Button
                    type="submit"
                    className="btn-gold-filled w-full"
                    disabled={contactMutation.isPending}
                  >
                    {contactMutation.isPending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </div>
            </div>

            {/* Event Types */}
            <div>
              <h3 className="heading-font text-3xl font-bold mb-6">
                What We Specialize In
              </h3>
              <div className="space-y-6">
                {eventTypes.map((type, index) => (
                  <div key={index} className="flex items-start space-x-4 p-6 bg-background rounded-xl hover:bg-accent transition-colors duration-300">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <type.icon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h4 className="heading-font text-xl font-semibold mb-2">{type.title}</h4>
                      <p className="text-muted-foreground">{type.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="heading-font text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-muted-foreground">Quick answers to common questions</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div>
              <h4 className="heading-font text-xl font-semibold mb-3">How far in advance should I book?</h4>
              <p className="text-muted-foreground mb-6">We recommend booking 3-6 months in advance for optimal venue and vendor availability, though we can accommodate shorter timelines.</p>
              
              <h4 className="heading-font text-xl font-semibold mb-3">Do you handle all vendor coordination?</h4>
              <p className="text-muted-foreground">Yes, we manage all vendor relationships, contracts, and coordination so you can focus on enjoying your event.</p>
            </div>
            <div>
              <h4 className="heading-font text-xl font-semibold mb-3">What's included in your planning services?</h4>
              <p className="text-muted-foreground mb-6">Our comprehensive packages include venue selection, vendor coordination, design, timeline management, and on-site coordination.</p>
              
              <h4 className="heading-font text-xl font-semibold mb-3">Can you work within my budget?</h4>
              <p className="text-muted-foreground">Absolutely! We create beautiful events at various budget levels and provide transparent pricing throughout the process.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="heading-font text-4xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Contact us today for a free consultation and let's start planning your extraordinary event.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="btn-gold-filled text-lg px-8 py-4">
                Schedule Consultation
              </Button>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-black text-lg px-8 py-4">
                View Our Portfolio
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}