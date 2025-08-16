import { Calendar, CheckSquare, Palette } from "lucide-react";

const services = [
  {
    icon: Calendar,
    title: "Event Planning",
    description: "From concept to completion, we meticulously plan every detail of your event. Our comprehensive planning services ensure a seamless and stress-free experience for you and your guests."
  },
  {
    icon: CheckSquare,
    title: "Event Management",
    description: "Our experienced team coordinates all aspects of your event on the day, ensuring everything runs smoothly. We handle logistics, vendors, and timeline management with precision and care."
  },
  {
    icon: Palette,
    title: "Event Design",
    description: "Transform your venue with our creative design expertise. We create stunning visual experiences through lighting, decor, floral arrangements, and thematic elements that captivate your guests."
  }
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="heading-font text-4xl md:text-5xl font-bold mb-4">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We specialize in breathtaking events that leave a lasting impression
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="service-card group">
              <service.icon className="service-icon mx-auto" />
              <h4 className="heading-font text-2xl font-semibold mb-4">
                {service.title}
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
