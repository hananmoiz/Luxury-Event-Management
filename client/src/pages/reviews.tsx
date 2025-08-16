import { useState, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Star, User, Calendar, ThumbsUp } from "lucide-react";

interface Review {
  id: string;
  name: string;
  email: string;
  rating: number;
  title: string;
  comment: string;
  eventType: string;
  date: string;
  helpful: number;
}

interface ReviewFormData {
  name: string;
  email: string;
  rating: number;
  title: string;
  comment: string;
  eventType: string;
}

const eventTypes = [
  "Corporate Events",
  "Weddings", 
  "Private Parties",
  "Charity Galas",
  "Product Launches",
  "Conferences",
  "Other"
];

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<ReviewFormData>({
    name: "",
    email: "",
    rating: 5,
    title: "",
    comment: "",
    eventType: ""
  });
  
  const { toast } = useToast();

  // Load reviews from localStorage on component mount
  useEffect(() => {
    const savedReviews = localStorage.getItem('eventora-reviews');
    if (savedReviews) {
      setReviews(JSON.parse(savedReviews));
    } else {
      // Add some initial demo reviews
      const demoReviews: Review[] = [
        {
          id: "1",
          name: "Sarah Johnson",
          email: "sarah@example.com",
          rating: 5,
          title: "Absolutely Perfect Wedding!",
          comment: "Eventora made our wedding day absolutely magical. Every detail was perfect, from the floral arrangements to the seamless coordination. The team was professional, responsive, and went above and beyond our expectations.",
          eventType: "Weddings",
          date: "2024-12-15",
          helpful: 8
        },
        {
          id: "2", 
          name: "Michael Chen",
          email: "michael@company.com",
          rating: 5,
          title: "Outstanding Corporate Event",
          comment: "Our annual company gala was a huge success thanks to Eventora. They handled everything professionally and created an elegant atmosphere that impressed all our clients and employees.",
          eventType: "Corporate Events",
          date: "2024-11-28",
          helpful: 12
        },
        {
          id: "3",
          name: "Emma Rodriguez",
          email: "emma@email.com", 
          rating: 4,
          title: "Great Experience Overall",
          comment: "Eventora organized our charity fundraiser beautifully. The attention to detail was impressive and the event raised more than we expected. Minor communication delays initially, but they more than made up for it.",
          eventType: "Charity Galas",
          date: "2024-10-20",
          helpful: 6
        }
      ];
      setReviews(demoReviews);
      localStorage.setItem('eventora-reviews', JSON.stringify(demoReviews));
    }
  }, []);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.email.trim() || !formData.title.trim() || !formData.comment.trim() || !formData.eventType) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const newReview: Review = {
        id: Date.now().toString(),
        ...formData,
        date: new Date().toISOString().split('T')[0],
        helpful: 0
      };

      const updatedReviews = [newReview, ...reviews];
      setReviews(updatedReviews);
      localStorage.setItem('eventora-reviews', JSON.stringify(updatedReviews));
      
      toast({
        title: "Review Submitted!",
        description: "Thank you for your feedback! Your review has been published.",
      });
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        rating: 5,
        title: "",
        comment: "",
        eventType: ""
      });
      setShowForm(false);
      
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit review. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof ReviewFormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleHelpful = (reviewId: string) => {
    const updatedReviews = reviews.map(review => 
      review.id === reviewId 
        ? { ...review, helpful: review.helpful + 1 }
        : review
    );
    setReviews(updatedReviews);
    localStorage.setItem('eventora-reviews', JSON.stringify(updatedReviews));
  };

  const renderStars = (rating: number, interactive = false, onRatingChange?: (rating: number) => void) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-5 w-5 ${
              star <= rating 
                ? 'fill-primary text-primary' 
                : 'text-muted-foreground'
            } ${interactive ? 'cursor-pointer hover:text-primary' : ''}`}
            onClick={() => interactive && onRatingChange && onRatingChange(star)}
          />
        ))}
      </div>
    );
  };

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
    : "0.0";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-background to-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="heading-font text-4xl md:text-6xl font-bold mb-6">
              Client Reviews
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              See what our clients say about their unforgettable events with Eventora
            </p>
            
            <div className="flex items-center justify-center space-x-8 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">{averageRating}</div>
                <div className="flex items-center justify-center mt-1">
                  {renderStars(parseFloat(averageRating))}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  Based on {reviews.length} reviews
                </div>
              </div>
            </div>

            <Button 
              onClick={() => setShowForm(!showForm)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3"
            >
              {showForm ? "Cancel" : "Write a Review"}
            </Button>
          </div>
        </div>
      </section>

      {/* Review Form */}
      {showForm && (
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="bg-background p-8 rounded-2xl">
                <h2 className="heading-font text-2xl font-semibold mb-6">Share Your Experience</h2>
                
                <form onSubmit={handleSubmitReview} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        className="bg-secondary border-accent focus:border-primary transition-colors"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        className="bg-secondary border-accent focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Rating *
                      </label>
                      <div className="flex items-center space-x-2">
                        {renderStars(formData.rating, true, (rating) => handleInputChange("rating", rating))}
                        <span className="text-sm text-muted-foreground ml-2">
                          {formData.rating} star{formData.rating !== 1 ? 's' : ''}
                        </span>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="eventType" className="block text-sm font-medium mb-2">
                        Event Type *
                      </label>
                      <select
                        id="eventType"
                        value={formData.eventType}
                        onChange={(e) => handleInputChange("eventType", e.target.value)}
                        className="w-full px-3 py-2 bg-secondary border border-accent rounded-md focus:border-primary transition-colors"
                      >
                        <option value="">Select event type</option>
                        {eventTypes.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="title" className="block text-sm font-medium mb-2">
                      Review Title *
                    </label>
                    <Input
                      id="title"
                      type="text"
                      placeholder="Summarize your experience"
                      value={formData.title}
                      onChange={(e) => handleInputChange("title", e.target.value)}
                      className="bg-secondary border-accent focus:border-primary transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="comment" className="block text-sm font-medium mb-2">
                      Your Review *
                    </label>
                    <Textarea
                      id="comment"
                      placeholder="Tell us about your experience with Eventora..."
                      value={formData.comment}
                      onChange={(e) => handleInputChange("comment", e.target.value)}
                      className="bg-secondary border-accent focus:border-primary transition-colors min-h-[120px]"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 px-8 rounded-lg transition-colors disabled:opacity-50"
                  >
                    {isSubmitting ? "Submitting..." : "Submit Review"}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Reviews List */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="heading-font text-3xl font-bold text-center mb-16">
              What Our Clients Say
            </h2>

            <div className="space-y-8">
              {reviews.map((review) => (
                <div key={review.id} className="bg-secondary p-8 rounded-2xl hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <User className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{review.name}</h3>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(review.date).toLocaleDateString()}</span>
                          <span>•</span>
                          <span>{review.eventType}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      {renderStars(review.rating)}
                    </div>
                  </div>

                  <h4 className="heading-font text-xl font-semibold mb-3">{review.title}</h4>
                  <p className="text-muted-foreground leading-relaxed mb-4">{review.comment}</p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-accent">
                    <button
                      onClick={() => handleHelpful(review.id)}
                      className="flex items-center space-x-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ThumbsUp className="h-4 w-4" />
                      <span>Helpful ({review.helpful})</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {reviews.length === 0 && (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No Reviews Yet</h3>
                <p className="text-muted-foreground mb-6">
                  Be the first to share your experience with Eventora!
                </p>
                <Button 
                  onClick={() => setShowForm(true)}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  Write the First Review
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}