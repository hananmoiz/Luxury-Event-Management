import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Star, User, Quote } from "lucide-react";
import { Link } from "wouter";

interface Review {
  id: string;
  name: string;
  rating: number;
  title: string;
  comment: string;
  eventType: string;
  date: string;
}

export function ReviewsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    const savedReviews = localStorage.getItem('eventora-reviews');
    if (savedReviews) {
      const allReviews = JSON.parse(savedReviews);
      // Show only the latest 3 reviews on homepage
      setReviews(allReviews.slice(0, 3));
    }
  }, []);

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= rating 
                ? 'fill-primary text-primary' 
                : 'text-muted-foreground'
            }`}
          />
        ))}
      </div>
    );
  };

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
    : "5.0";

  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="heading-font text-3xl md:text-5xl font-bold mb-6">
            What Our Clients Say
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Don't just take our word for it - hear from clients who've experienced the Eventora difference.
          </p>
          
          <div className="flex items-center justify-center space-x-4 mb-8">
            <div className="flex items-center space-x-2">
              {renderStars(5)}
              <span className="text-2xl font-bold text-primary">{averageRating}</span>
            </div>
            <span className="text-muted-foreground">
              Based on {reviews.length > 0 ? reviews.length : 'verified'} client reviews
            </span>
          </div>
        </div>

        {reviews.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {reviews.map((review) => (
              <div key={review.id} className="bg-background p-6 rounded-2xl hover:shadow-lg transition-all duration-300 group relative">
                <Quote className="h-8 w-8 text-primary/20 absolute top-4 right-4" />
                
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{review.name}</h4>
                    <div className="flex items-center space-x-2">
                      {renderStars(review.rating)}
                    </div>
                  </div>
                </div>

                <h5 className="font-semibold mb-2 text-primary">{review.title}</h5>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-4">
                  {review.comment}
                </p>
                
                <div className="text-xs text-muted-foreground border-t border-accent pt-3">
                  {review.eventType} • {new Date(review.date).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Demo reviews when no user reviews exist */}
            <div className="bg-background p-6 rounded-2xl hover:shadow-lg transition-all duration-300 group relative">
              <Quote className="h-8 w-8 text-primary/20 absolute top-4 right-4" />
              
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <User className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold">Sarah Johnson</h4>
                  <div className="flex items-center space-x-2">
                    {renderStars(5)}
                  </div>
                </div>
              </div>

              <h5 className="font-semibold mb-2 text-primary">Absolutely Perfect Wedding!</h5>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                Eventora made our wedding day absolutely magical. Every detail was perfect, from the floral arrangements to the seamless coordination.
              </p>
              
              <div className="text-xs text-muted-foreground border-t border-accent pt-3">
                Wedding • Recently
              </div>
            </div>

            <div className="bg-background p-6 rounded-2xl hover:shadow-lg transition-all duration-300 group relative">
              <Quote className="h-8 w-8 text-primary/20 absolute top-4 right-4" />
              
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <User className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold">Michael Chen</h4>
                  <div className="flex items-center space-x-2">
                    {renderStars(5)}
                  </div>
                </div>
              </div>

              <h5 className="font-semibold mb-2 text-primary">Outstanding Corporate Event</h5>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                Our annual company gala was a huge success. They handled everything professionally and created an elegant atmosphere.
              </p>
              
              <div className="text-xs text-muted-foreground border-t border-accent pt-3">
                Corporate Event • Recently
              </div>
            </div>

            <div className="bg-background p-6 rounded-2xl hover:shadow-lg transition-all duration-300 group relative">
              <Quote className="h-8 w-8 text-primary/20 absolute top-4 right-4" />
              
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <User className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold">Emma Rodriguez</h4>
                  <div className="flex items-center space-x-2">
                    {renderStars(4)}
                  </div>
                </div>
              </div>

              <h5 className="font-semibold mb-2 text-primary">Great Experience Overall</h5>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                Beautiful charity fundraiser organization. The attention to detail was impressive and the event exceeded expectations.
              </p>
              
              <div className="text-xs text-muted-foreground border-t border-accent pt-3">
                Charity Gala • Recently
              </div>
            </div>
          </div>
        )}

        <div className="text-center">
          <Link href="/reviews">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3">
              {reviews.length > 0 ? 'View All Reviews' : 'Read More Reviews'}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}