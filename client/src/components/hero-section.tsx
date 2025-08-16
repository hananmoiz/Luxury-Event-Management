import { Button } from "@/components/ui/button";

export function HeroSection() {
  const handleBookNow = () => {
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center text-center relative"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1530103862676-de8c9debad1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="heading-font text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-shadow-lg">
            Experience Luxury
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-shadow-md opacity-90">
            Unforgettable Events, Seamless Booking
          </p>
          <Button 
            onClick={handleBookNow}
            className="btn-gold-filled text-lg px-12 py-6 hover:shadow-gold"
          >
            BOOK NOW
          </Button>
        </div>
      </div>
    </section>
  );
}
