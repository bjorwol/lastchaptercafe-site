import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar, Clock, Users } from 'lucide-react';

interface EventsProps {
  onSectionChange?: (section: string) => void;
}

export function Events({ onSectionChange }: EventsProps) {
  const upcomingEvents = [
    {
      title: "monthly book club: tomorrow, and tomorrow, and tomorrow",
      date: "january 25, 2025",
      time: "7:30 pm - 9:00 pm",
      type: "book club",
      description: "join us for a discussion of gabrielle zevin's acclaimed novel about friendship, love, and the art of creation.",
      capacity: "15 spots",
      price: "free with book purchase"
    },
    {
      title: "poetry workshop: finding your voice",
      date: "february 1, 2025", 
      time: "2:00 pm - 4:00 pm",
      type: "workshop",
      description: "led by local poet sarah chen, explore different forms of poetry and discover your unique writing style.",
      capacity: "12 spots",
      price: "$25 (includes materials)"
    },
    {
      title: "matcha ceremony & mindfulness",
      date: "february 8, 2025",
      time: "11:00 am - 12:30 pm", 
      type: "workshop",
      description: "learn the traditional art of matcha preparation while practicing mindfulness and meditation.",
      capacity: "8 spots",
      price: "$35 (includes premium matcha)"
    },
    {
      title: "local authors pop-up: fiction showcase",
      date: "february 15, 2025",
      time: "6:00 pm - 8:00 pm",
      type: "pop-up",
      description: "meet three local fiction writers, hear readings from their latest works, and get books signed.",
      capacity: "25 spots",
      price: "free"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-6 space-y-8">
      {/* Upcoming Events */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="h-6 w-6" style={{ color: 'var(--cafe-green-light)' }} />
          <h2 className="text-2xl font-heading font-bold" style={{ color: 'var(--cafe-green)' }}>
            upcoming events
          </h2>
        </div>
        <div className="space-y-4">
          <Card className="border-accent/50">
            <CardContent className="p-6 text-center">
              <p className="text-muted-foreground text-sm md:text-base">
                nothing this month, check back soon for updates or visit our instagram @lastchaptercafe
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Event Information */}
      <section className="text-center">
        <Card className="border-accent">
          <CardContent className="p-6">
            <h3 className="text-lg mb-3 font-heading font-bold" style={{ color: 'var(--cafe-green)' }}>
              want to host an event?
            </h3>
            <p className="text-muted-foreground mb-4 text-sm">
              we love collaborating with local creators, authors, and community groups. 
              get in touch to discuss hosting your next event at last chapter café.
            </p>
            <div className="flex justify-center">
              <Button 
                style={{ backgroundColor: 'var(--cafe-pink)', color: 'var(--accent-foreground)' }} 
                className="hover:opacity-90"
                onClick={() => onSectionChange?.('contact')}
              >
                contact us
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}