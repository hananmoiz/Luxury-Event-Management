import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import emailjs from '@emailjs/browser';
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
  
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast({
        title: "Validation Error",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      // EmailJS configuration (you can set these as environment variables)
      const serviceId = 'service_eventora'; // You'll need to create this in EmailJS
      const templateId = 'template_eventora'; // You'll need to create this template
      const publicKey = 'YOUR_EMAILJS_PUBLIC_KEY'; // You'll need to get this from EmailJS
      
      // Template parameters for EmailJS
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        to_email: 'hananmoiz904@gmail.com',
        reply_to: formData.email,
        company_name: 'Eventora',
      };

      // Send email using EmailJS
      await emailjs.send(serviceId, templateId, templateParams, publicKey);
      
      toast({
        title: "Message Sent Successfully!",
        description: "Thank you for your message! We will get back to you soon.",
      });
      
      // Clear the form
      setFormData({ name: "", email: "", message: "" });
      
    } catch (error) {
      console.error('EmailJS Error:', error);
      
      // Show fallback message with direct contact info
      toast({
        title: "Email Service Unavailable",
        description: "Please contact us directly at hananmoiz904@gmail.com or call 0321-4196992 for immediate assistance.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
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
                    <p key={idx} className="text-sm text-muted-foreground">{detail}</p>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Types Section */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="heading-font text-3xl md:text-5xl font-bold mb-6">
              Events We Specialize In
            </h2>
            <p className="text-lg text-muted-foreground">
              From intimate gatherings to grand celebrations, we bring expertise and elegance to every event type.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {eventTypes.map((event, index) => (
              <div key={index} className="text-center p-8 bg-background rounded-2xl hover:shadow-2xl transition-all duration-300 group">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6 group-hover:bg-primary/20 transition-colors">
                  <event.icon className="h-10 w-10 text-primary" />
                </div>
                <h3 className="heading-font text-xl font-semibold mb-3">{event.title}</h3>
                <p className="text-muted-foreground">{event.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="heading-font text-3xl md:text-5xl font-bold mb-6">
                Let's Start Planning
              </h2>
              <p className="text-lg text-muted-foreground">
                Share your vision with us and we'll create something extraordinary together.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* Contact Form */}
              <div className="bg-secondary p-8 rounded-2xl">
                <h3 className="heading-font text-2xl font-semibold mb-6">Send us a Message</h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Full Name
                    </label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      className="bg-background border-accent focus:border-primary transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email Address
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className="bg-background border-accent focus:border-primary transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Tell us about your event
                    </label>
                    <Textarea
                      id="message"
                      placeholder="Describe your event vision, date, guest count, and any special requirements..."
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      className="bg-background border-accent focus:border-primary transition-colors min-h-[120px]"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    disabled={isLoading}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 px-8 rounded-lg transition-colors disabled:opacity-50"
                  >
                    {isLoading ? "Sending..." : "Send Message"}
                  </Button>
                </form>
                
                <div className="mt-6 p-4 bg-background rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    <strong>Note:</strong> This form sends emails directly from your browser. For immediate assistance, please call us at <span className="text-primary font-semibold">0321-4196992</span> or email <span className="text-primary font-semibold">hananmoiz904@gmail.com</span>
                  </p>
                </div>
              </div>

              {/* Why Choose Us */}
              <div className="space-y-8">
                <div>
                  <h3 className="heading-font text-2xl font-semibold mb-6">Why Choose Eventora?</h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <Sparkles className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Luxury Experience</h4>
                        <p className="text-muted-foreground text-sm">
                          We specialize in high-end events with attention to every detail, ensuring a sophisticated and memorable experience.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <Users className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Expert Team</h4>
                        <p className="text-muted-foreground text-sm">
                          Our experienced professionals have coordinated hundreds of successful events, from intimate gatherings to grand celebrations.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <Calendar className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Full-Service Planning</h4>
                        <p className="text-muted-foreground text-sm">
                          From concept to cleanup, we handle every aspect of your event so you can focus on enjoying the moment.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-primary/5 to-primary/10 p-6 rounded-2xl">
                  <h4 className="heading-font text-lg font-semibold mb-3">Ready to Get Started?</h4>
                  <p className="text-muted-foreground text-sm mb-4">
                    Let's schedule a consultation to discuss your event vision and how we can bring it to life.
                  </p>
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4 text-primary" />
                      <span className="font-medium">0321-4196992</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4 text-primary" />
                      <span className="font-medium">info@eventora.com</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}