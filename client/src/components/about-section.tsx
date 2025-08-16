import { Button } from "@/components/ui/button";

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="heading-font text-4xl md:text-5xl font-bold mb-6 text-left">
              About Us
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground">
              <p>
                At Eventora, we believe that every moment deserves to be extraordinary. 
                With over a decade of experience in luxury event management, we specialize 
                in transforming your vision into breathtaking reality.
              </p>
              <p>
                Our team of dedicated professionals combines creativity, precision, and 
                attention to detail to deliver events that exceed expectations. From intimate 
                gatherings to grand celebrations, we handle every aspect with the elegance 
                and sophistication your special occasion deserves.
              </p>
              <p>
                We pride ourselves on our personalized approach, ensuring that each event 
                reflects your unique style and preferences while maintaining the highest 
                standards of luxury and refinement.
              </p>
            </div>
            <Button className="btn-gold mt-8">
              Learn More
            </Button>
          </div>
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Luxury event setup"
              className="w-full h-96 object-cover rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
