import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Calendar, CheckSquare, Palette, Heart, Building2, Sparkles, Users, Camera } from "lucide-react";

const mainServices = [
  {
    icon: Calendar,
    title: "Event Planning",
    description: "Comprehensive event planning from initial concept to final execution, ensuring every detail is perfectly orchestrated.",
    features: ["Timeline Development", "Vendor Coordination", "Budget Management", "Risk Assessment"]
  },
  {
    icon: CheckSquare,
    title: "Event Management",
    description: "Professional on-site coordination ensuring your event runs seamlessly from start to finish.",
    features: ["Day-of Coordination", "Vendor Management", "Timeline Execution", "Problem Resolution"]
  },
  {
    icon: Palette,
    title: "Event Design",
    description: "Creative design services that transform venues into stunning spaces that reflect your vision.",
    features: ["Theme Development", "Decor Planning", "Lighting Design", "Floral Arrangements"]
  }
];

const specialtyServices = [
  {
    icon: Heart,
    title: "Luxury Weddings",
    description: "Create the wedding of your dreams with our comprehensive wedding planning services.",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    icon: Building2,
    title: "Corporate Events",
    description: "Professional corporate event planning that enhances your brand and achieves business objectives.",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    icon: Sparkles,
    title: "Charity Galas",
    description: "Elegant fundraising events that inspire generosity and make a meaningful impact.",
    image: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    icon: Users,
    title: "Private Celebrations",
    description: "Intimate gatherings and milestone celebrations designed around your personal style.",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

const additionalServices = [
  "Venue Selection & Booking",
  "Catering Coordination",
  "Entertainment Booking",
  "Photography & Videography",
  "Transportation Arrangements",
  "Guest Management",
  "Audio/Visual Production",
  "Security Coordination"
];

export default function Services() {
  const scrollToContact = () => {
    window.location.href = "/#contact";
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-background to-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="heading-font text-4xl md:text-6xl font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Comprehensive event solutions tailored to create extraordinary experiences that exceed your expectations.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="heading-font text-4xl font-bold mb-4">Core Services</h2>
            <p className="text-xl text-muted-foreground">
              Our foundational services that ensure your event's success
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {mainServices.map((service, index) => (
              <div key={index} className="service-card group">
                <service.icon className="service-icon mx-auto" />
                <h3 className="heading-font text-2xl font-semibold mb-4">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialty Services Section */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="heading-font text-4xl font-bold mb-4">Specialty Events</h2>
            <p className="text-xl text-muted-foreground">
              Specialized services for unique occasions
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {specialtyServices.map((service, index) => (
              <div key={index} className="bg-background rounded-2xl overflow-hidden hover:transform hover:-translate-y-2 transition-all duration-300">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <div className="flex items-center mb-4">
                    <service.icon className="h-8 w-8 text-primary mr-3" />
                    <h3 className="heading-font text-2xl font-semibold">{service.title}</h3>
                  </div>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="heading-font text-4xl font-bold mb-4">Additional Services</h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive support for every aspect of your event
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <div key={index} className="bg-secondary rounded-xl p-6 text-center hover:bg-accent transition-colors duration-300">
                <CheckSquare className="h-8 w-8 text-primary mx-auto mb-3" />
                <p className="font-medium">{service}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="heading-font text-4xl font-bold mb-4">Our Process</h2>
            <p className="text-xl text-muted-foreground">
              How we bring your vision to life
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-black rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
              <h4 className="heading-font text-xl font-semibold mb-3">Consultation</h4>
              <p className="text-muted-foreground">We listen to your vision and understand your requirements in detail.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-black rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
              <h4 className="heading-font text-xl font-semibold mb-3">Planning</h4>
              <p className="text-muted-foreground">Detailed planning with timelines, budgets, and vendor coordination.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-black rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
              <h4 className="heading-font text-xl font-semibold mb-3">Coordination</h4>
              <p className="text-muted-foreground">Managing all vendors and logistics leading up to your event.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-black rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">4</div>
              <h4 className="heading-font text-xl font-semibold mb-3">Execution</h4>
              <p className="text-muted-foreground">Flawless event execution with on-site management and support.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="heading-font text-4xl font-bold mb-6">Ready to Start Planning?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let's discuss your event vision and create something truly extraordinary together.
            </p>
            <Button onClick={scrollToContact} className="btn-gold-filled text-lg px-12 py-6">
              Get Your Free Consultation
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}