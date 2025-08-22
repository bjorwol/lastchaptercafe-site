import React from 'react';
import { ImageSlideshow } from './ImageSlideshow';
import { Reviews } from './Reviews';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Calendar, Coffee, BookOpen } from 'lucide-react';
import { LastChapterLogo } from './LastChapterLogo';

interface HomeProps {
  onSectionChange: (section: string) => void;
}

export function Home({ onSectionChange }: HomeProps) {
  return (
    <div className="space-y-6 md:space-y-8">
      {/* Hero Section with Slideshow */}
      <section className="relative">
        <ImageSlideshow />
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <div className="ml-4 sm:ml-8 md:ml-12 lg:ml-16">
            <LastChapterLogo className="max-w-xs sm:max-w-sm md:max-w-2xl lg:max-w-4xl h-auto" />
          </div>
        </div>
      </section>

      {/* About Synopsis */}
      <section className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <h2 className="text-xl md:text-2xl font-heading font-bold" style={{ color: 'var(--cafe-green)' }}>
            our story in brief
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-muted-foreground">
            our name is a reminder to make every visit feel unforgettable, like the last chapter you can't put down. 
            from curated reads to crafted drinks, we're here to be part of your favorite moments. we believe that 
            books and coffee are both best enjoyed slowly, with intention.
          </p>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => onSectionChange('about')}
            style={{ backgroundColor: 'var(--cafe-pink)', color: 'var(--accent-foreground)', borderColor: 'var(--cafe-pink)' }}
            className="hover:opacity-90"
          >
            read our full story
          </Button>
        </div>
      </section>

      {/* Reviews Section */}
      <Reviews />

      {/* Quick Highlights */}
      <section className="bg-secondary/10 py-6 md:py-8">
        <div className="container mx-auto px-4">
          <h2 className="text-xl md:text-2xl text-center mb-6 font-heading font-bold" style={{ color: 'var(--cafe-green)' }}>
            what's happening
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            <Card className="border-accent">
              <CardContent className="p-4 text-center space-y-3">
                <Coffee className="h-6 w-6 md:h-8 md:w-8 mx-auto" style={{ color: 'var(--cafe-green-light)' }} />
                <h3 className="font-heading font-bold text-sm md:text-base">current specials</h3>
                <p className="text-muted-foreground text-xs md:text-sm">
                  try our seasonal fall specials before it's gone for next season
                </p>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => onSectionChange('menu')}
                  style={{ backgroundColor: 'var(--cafe-pink)', color: 'var(--accent-foreground)', borderColor: 'var(--cafe-pink)' }}
                  className="hover:opacity-90"
                >
                  view menu
                </Button>
              </CardContent>
            </Card>

            <Card className="border-accent">
              <CardContent className="p-4 text-center space-y-3">
                <Calendar className="h-6 w-6 md:h-8 md:w-8 mx-auto" style={{ color: 'var(--cafe-green-light)' }} />
                <h3 className="font-heading font-bold text-sm md:text-base">upcoming events</h3>
                <p className="text-muted-foreground text-xs md:text-sm">
                  we host a variety of different events each month!
                </p>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => onSectionChange('events')}
                  style={{ backgroundColor: 'var(--cafe-pink)', color: 'var(--accent-foreground)', borderColor: 'var(--cafe-pink)' }}
                  className="hover:opacity-90"
                >
                  see events
                </Button>
              </CardContent>
            </Card>

            <Card className="border-accent sm:col-span-2 lg:col-span-1">
              <CardContent className="p-4 text-center space-y-3">
                <BookOpen className="h-6 w-6 md:h-8 md:w-8 mx-auto" style={{ color: 'var(--cafe-green-light)' }} />
                <h3 className="font-heading font-bold text-sm md:text-base">seasonal reads</h3>
                <p className="text-muted-foreground text-xs md:text-sm">
                  discover our blind date books and take a chance!
                </p>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => onSectionChange('books')}
                  style={{ backgroundColor: 'var(--cafe-pink)', color: 'var(--accent-foreground)', borderColor: 'var(--cafe-pink)' }}
                  className="hover:opacity-90"
                >
                  browse books
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}