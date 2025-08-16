import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Award, Users, Clock, Star } from "lucide-react";

const stats = [
  { icon: Award, number: "500+", label: "Events Completed" },
  { icon: Users, number: "1000+", label: "Happy Clients" },
  { icon: Clock, number: "10+", label: "Years Experience" },
  { icon: Star, number: "5.0", label: "Average Rating" },
];

const team = [
  {
    name: "Sarah Johnson",
    role: "Founder & Creative Director",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b2c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    description: "With over 15 years in luxury event planning, Sarah brings unparalleled creativity and attention to detail."
  },
  {
    name: "Michael Chen",
    role: "Event Operations Manager",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    description: "Michael ensures every event runs seamlessly, coordinating vendors and logistics with precision."
  },
  {
    name: "Emily Rodriguez",
    role: "Design Specialist",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    description: "Emily transforms venues into stunning spaces that perfectly capture your vision and style."
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-background to-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="heading-font text-4xl md:text-6xl font-bold mb-6">
              About Eventora
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Creating extraordinary experiences through passion, precision, and uncompromising excellence in luxury event management.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-font text-4xl font-bold mb-6">Our Story</h2>
              <div className="space-y-6 text-lg text-muted-foreground">
                <p>
                  Founded in 2014, Eventora began with a simple yet ambitious vision: to transform the way luxury events are conceived, planned, and executed. What started as a passion project has evolved into one of the most sought-after event management companies in the industry.
                </p>
                <p>
                  Our journey has been marked by countless unforgettable moments – from intimate wedding ceremonies that brought tears of joy to grand corporate galas that left lasting impressions. Each event has taught us something new and reinforced our commitment to excellence.
                </p>
                <p>
                  Today, we stand proud as a team of creative professionals who share a common goal: making your dreams come to life through meticulously planned and flawlessly executed events.
                </p>
              </div>
            </div>
            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Eventora team planning"
                className="w-full h-96 object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="heading-font text-4xl font-bold mb-4">Our Achievements</h2>
            <p className="text-xl text-muted-foreground">Numbers that speak to our dedication and success</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="heading-font text-3xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="heading-font text-4xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The creative minds behind every successful event
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-48 h-48 object-cover rounded-full mx-auto border-4 border-primary/20"
                  />
                </div>
                <h4 className="heading-font text-2xl font-semibold mb-2">{member.name}</h4>
                <p className="text-primary font-medium mb-4">{member.role}</p>
                <p className="text-muted-foreground">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="heading-font text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground">The principles that guide everything we do</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-8">
              <h4 className="heading-font text-2xl font-semibold mb-4">Excellence</h4>
              <p className="text-muted-foreground">
                We pursue perfection in every detail, ensuring that each event exceeds expectations and creates lasting memories.
              </p>
            </div>
            <div className="text-center p-8">
              <h4 className="heading-font text-2xl font-semibold mb-4">Innovation</h4>
              <p className="text-muted-foreground">
                We continuously evolve our approach, embracing new trends and technologies to create unique experiences.
              </p>
            </div>
            <div className="text-center p-8">
              <h4 className="heading-font text-2xl font-semibold mb-4">Integrity</h4>
              <p className="text-muted-foreground">
                We build trust through transparent communication, honest pricing, and unwavering commitment to our promises.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="heading-font text-4xl font-bold mb-6">Ready to Work Together?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let's create something extraordinary together. Contact us today to start planning your perfect event.
            </p>
            <Button className="btn-gold-filled text-lg px-12 py-6">
              Get Started Today
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}