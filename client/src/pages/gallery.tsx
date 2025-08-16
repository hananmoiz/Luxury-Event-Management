import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

const categories = ["All", "Weddings", "Corporate", "Galas", "Private Events"];

const galleryItems = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    title: "Elegant Garden Wedding",
    category: "Weddings",
    description: "A stunning outdoor ceremony with romantic lighting and floral arrangements."
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    title: "Corporate Annual Gala",
    category: "Corporate",
    description: "Sophisticated corporate event with modern staging and professional lighting."
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    title: "Charity Fundraiser",
    category: "Galas",
    description: "Inspiring charity gala that raised significant funds for a meaningful cause."
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    title: "Milestone Birthday",
    category: "Private Events",
    description: "Intimate celebration with personalized touches and elegant decor."
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    title: "Product Launch Event",
    category: "Corporate",
    description: "Dynamic product launch with interactive displays and engaging presentations."
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    title: "Anniversary Celebration",
    category: "Private Events",
    description: "Romantic anniversary dinner with intimate lighting and luxury details."
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    title: "Luxury Wedding Reception",
    category: "Weddings",
    description: "Opulent reception hall with crystal chandeliers and gold accents."
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    title: "Awards Ceremony",
    category: "Galas",
    description: "Prestigious awards ceremony with stage design and VIP seating."
  },
  {
    id: 9,
    image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    title: "Beach Wedding",
    category: "Weddings",
    description: "Romantic beachside ceremony with ocean views and natural beauty."
  },
  {
    id: 10,
    image: "https://images.unsplash.com/photo-1556125574-d7f27ec36a06?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    title: "Conference & Exhibition",
    category: "Corporate",
    description: "Large-scale conference with multiple breakout sessions and networking areas."
  },
  {
    id: 11,
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    title: "Fashion Show Gala",
    category: "Galas",
    description: "High-fashion runway event with dramatic lighting and celebrity guests."
  },
  {
    id: 12,
    image: "https://images.unsplash.com/photo-1464195643332-1f236b1c2255?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    title: "Garden Party",
    category: "Private Events",
    description: "Whimsical outdoor party with botanical themes and natural elements."
  }
];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<typeof galleryItems[0] | null>(null);

  const filteredItems = selectedCategory === "All" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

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
              Event Gallery
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Explore our portfolio of extraordinary events and witness the magic we create for our clients.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                variant={selectedCategory === category ? "default" : "outline"}
                className={
                  selectedCategory === category
                    ? "bg-primary text-black hover:bg-primary/90"
                    : "border-primary text-primary hover:bg-primary hover:text-black"
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="portfolio-item group cursor-pointer"
                onClick={() => setSelectedImage(item)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover"
                />
                <div className="portfolio-overlay">
                  <div className="text-center">
                    <h5 className="text-white text-lg font-semibold mb-2">
                      {item.title}
                    </h5>
                    <p className="text-primary text-sm">
                      {item.category}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-primary transition-colors"
            >
              <X className="h-8 w-8" />
            </button>
            <div className="bg-background rounded-2xl overflow-hidden">
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full h-96 object-cover"
              />
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="heading-font text-2xl font-bold">{selectedImage.title}</h3>
                  <span className="text-primary font-medium">{selectedImage.category}</span>
                </div>
                <p className="text-muted-foreground">{selectedImage.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stats Section */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="heading-font text-4xl font-bold mb-4">Our Impact</h2>
            <p className="text-xl text-muted-foreground">
              Every event tells a story of success and satisfaction
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="heading-font text-4xl font-bold text-primary mb-2">500+</div>
              <p className="text-muted-foreground">Events Completed</p>
            </div>
            <div className="text-center">
              <div className="heading-font text-4xl font-bold text-primary mb-2">1000+</div>
              <p className="text-muted-foreground">Happy Clients</p>
            </div>
            <div className="text-center">
              <div className="heading-font text-4xl font-bold text-primary mb-2">50+</div>
              <p className="text-muted-foreground">Awards Won</p>
            </div>
            <div className="text-center">
              <div className="heading-font text-4xl font-bold text-primary mb-2">98%</div>
              <p className="text-muted-foreground">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="heading-font text-4xl font-bold mb-6">Ready to Create Your Event?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let us bring your vision to life and create memories that will last forever.
            </p>
            <Button onClick={scrollToContact} className="btn-gold-filled text-lg px-12 py-6">
              Start Planning Your Event
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}