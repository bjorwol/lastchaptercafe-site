import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Gift, Heart } from 'lucide-react';

export function Books() {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div className="container mx-auto px-4 py-6 space-y-8">
      <section>
        <div className="max-w-4xl mx-auto">
          <Card className="border-accent/50 hover:shadow-lg transition-shadow">
            <CardContent className="p-6 text-center space-y-4">
              <div className="flex justify-center">
                <Heart className="h-8 w-8" style={{ color: 'var(--cafe-pink)' }} />
              </div>
              
              <div className="space-y-3">
                <h3 className="text-xl font-heading font-bold" style={{ color: 'var(--cafe-green)' }}>
                  take a chance on love at first read
                </h3>
                <p className="text-base text-muted-foreground max-w-2xl mx-auto">
                  each book is wrapped with only a few enticing clues about the genre, mood, and theme. 
                  perfect for adventurous readers looking to discover something new and fall in love with an unexpected story.
                </p>
              </div>
              
              <div className="bg-secondary/10 rounded-lg p-4 space-y-3">
                <h4 className="font-heading font-bold text-base" style={{ color: 'var(--cafe-green)' }}>
                  what you'll find:
                </h4>
                <div className="grid md:grid-cols-2 gap-3 text-left">
                  <div className="space-y-1">
                    <p className="text-xs">
                      <span className="font-heading font-bold" style={{ 
                        color: 'var(--cafe-green)',
                        fontFamily: 'var(--font-family-code)',
                        fontWeight: '600',
                        letterSpacing: '0.02em',
                        textTransform: 'uppercase',
                        lineHeight: '1.1'
                      }}>
                        genres:
                      </span>
                      <span className="text-sm text-muted-foreground" style={{ letterSpacing: '0' }}>
                        {" "}contemporary fiction, mystery/thriller, historical fiction, young adult fantasy, romance, literary fiction
                      </span>
                    </p>
                    <p className="text-xs">
                      <span className="font-heading font-bold" style={{ 
                        color: 'var(--cafe-green)',
                        fontFamily: 'var(--font-family-code)',
                        fontWeight: '600',
                        letterSpacing: '0.02em',
                        textTransform: 'uppercase',
                        lineHeight: '1.1'
                      }}>
                        moods:
                      </span>
                      <span className="text-sm text-muted-foreground" style={{ letterSpacing: '0' }}>
                        {" "}heartwarming, suspenseful, nostalgic, empowering, thought-provoking, atmospheric
                      </span>
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs">
                      <span className="font-heading font-bold" style={{ 
                        color: 'var(--cafe-green)',
                        fontFamily: 'var(--font-family-code)',
                        fontWeight: '600',
                        letterSpacing: '0.02em',
                        textTransform: 'uppercase',
                        lineHeight: '1.1'
                      }}>
                        themes:
                      </span>
                      <span className="text-sm text-muted-foreground" style={{ letterSpacing: '0' }}>
                        {" "}love & loss, coming of age, magical realism, small town secrets, strong protagonists, family sagas
                      </span>
                    </p>
                    <p className="text-xs">
                      <span className="font-heading font-bold" style={{ 
                        color: 'var(--cafe-green)',
                        fontFamily: 'var(--font-family-code)',
                        fontWeight: '600',
                        letterSpacing: '0.02em',
                        textTransform: 'uppercase',
                        lineHeight: '1.1'
                      }}>
                        perfect for:
                      </span>
                      <span className="text-sm text-muted-foreground" style={{ letterSpacing: '0' }}>
                        {" "}book club discussions, gift giving, expanding your reading horizons
                      </span>
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-3">
                <div className="text-center">
                  <p className="text-xl sm:text-2xl font-heading font-bold" style={{ color: 'var(--cafe-green)' }}>$15.99</p>
                  <p className="text-xs text-muted-foreground">each wrapped book</p>
                </div>
                <Button 
                  size="sm"
                  className="bg-accent text-accent-foreground hover:bg-accent/90 w-full sm:w-auto"
                  onClick={() => setShowPopup(true)}
                >
                  take the chance
                </Button>
              </div>
              
              <div className="border-t pt-4 mt-4">
                <p className="text-xs text-muted-foreground">
                  <span className="font-heading font-bold" style={{ 
                    color: 'var(--cafe-green)',
                    fontFamily: 'var(--font-family-code)',
                    fontWeight: '600',
                    letterSpacing: '0.02em',
                    textTransform: 'uppercase',
                    lineHeight: '1.1'
                  }}>
                    how it works:
                  </span>
                  <span className="text-sm text-muted-foreground" style={{ letterSpacing: '0' }}>
                    {" "}browse our wrapped selection, choose based on the clues that intrigue you, 
                    and discover your new favorite author. if you're not completely smitten, we'll help you find your perfect match.
                  </span>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Popup Dialog */}
      <Dialog open={showPopup} onOpenChange={setShowPopup}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center font-heading font-bold text-lg" style={{ color: 'var(--cafe-green)' }}>
              ready for your blind date?
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center space-y-3 py-4">
            <Heart className="h-10 w-10" style={{ color: 'var(--cafe-pink)' }} />
            <p className="text-center text-muted-foreground text-sm">
              come visit us in person to browse our carefully curated selection of wrapped books. 
              each one is waiting to become your next favorite read!
            </p>
            <Button 
              onClick={() => setShowPopup(false)}
              style={{ backgroundColor: 'var(--cafe-pink)', color: 'var(--accent-foreground)' }}
              className="hover:opacity-90"
              size="sm"
            >
              see you soon!
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}