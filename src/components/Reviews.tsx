import React, { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { Star } from 'lucide-react';

export function Reviews() {
  const reviews = [
    {
      id: 1,
      name: "hung h.",
      text: "you can tell that they use high quality ingrediants and the drinks are at the top of their game.",
      rating: 5,
    },
    {
      id: 2,
      name: "sean w.",
      text: "the matcha is super flavorful and yummy, both matcha drinks were great!",
      rating: 5,
    },
    {
      id: 3,
      name: "diana l.",
      text: "both of the drinks we ordered were delicious. you can immediately tell the syrups are homemade, nothing overly sweet or artificial.",
      rating: 5,
    },
    {
      id: 4,
      name: "nicole n.",
      text: "yvonne and her team put so much thought and care into what they produce. i love how the blind books are styled, so many goodies!",
      rating: 5,
    },
    {
      id: 5,
      name: "priya s.",
      text: "you can tell LCC cares about you and your feedback, if somethings not quite right in your drink, they will personally remake it. love that!",
      rating: 5,
    },
    {
      id: 6,
      name: "alex h.",
      text: "love the thoughtful curation of books and drinks. every visit feels special, like discovering a hidden gem.",
      rating: 5,
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % reviews.length);
    }, 4000); // Change review every 4 seconds

    return () => clearInterval(timer);
  }, [reviews.length]);

  return (
    <section className="bg-secondary/5 py-8 md:py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-xl md:text-2xl text-center mb-6 md:mb-8 font-heading font-bold" style={{ color: 'var(--cafe-green)' }}>
          what our community says
        </h2>
        
        <div className="relative overflow-hidden max-w-2xl mx-auto">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ 
              transform: `translateX(-${currentIndex * 100}%)`,
            }}
          >
            {reviews.map((review, index) => (
              <div
                key={review.id}
                className="w-full flex-shrink-0 px-2"
              >
                <Card className="border-accent/50 bg-background min-h-[200px] md:min-h-[220px]">
                  <CardContent className="p-4 md:p-6 h-full flex flex-col justify-center items-center text-center pt-8 md:pt-10">
                    <div className="flex items-center justify-center mb-3 md:mb-4">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star 
                          key={i} 
                          className="h-3 w-3 md:h-4 md:w-4 fill-current" 
                          style={{ color: 'var(--cafe-pink)' }}
                        />
                      ))}
                    </div>
                    <p className="text-xs md:text-sm text-muted-foreground mb-3 md:mb-4 leading-relaxed flex-grow flex items-center justify-center max-w-full">
                      "{review.text}"
                    </p>
                    <p className="font-heading font-bold text-xs md:text-sm" style={{ color: 'var(--cafe-green)' }}>
                      {review.name}
                    </p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Indicators */}
        <div className="flex justify-center mt-4 md:mt-6 space-x-2">
          {reviews.map((_, index) => (
            <button
              key={index}
              className="w-2 h-2 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-cafe-green focus:ring-offset-2"
              onClick={() => setCurrentIndex(index)}
              style={{ 
                backgroundColor: index === currentIndex ? 'var(--cafe-green)' : 'var(--cafe-green-light)',
                opacity: index === currentIndex ? 1 : 0.3
              }}
              aria-label={`Go to review ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}