import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { MapPin, Clock, Mail } from 'lucide-react';

export function Visit() {
  const hours = [
    { day: 'monday', time: 'closed' },
    { day: 'tuesday', time: 'closed' },
    { day: 'wednesday', time: 'closed' },
    { day: 'thursday', time: 'closed' },
    { day: 'friday', time: '10:30 am - 2:30 pm' },
    { day: 'saturday', time: '10:30 am - 2:30 pm' },
    { day: 'sunday', time: '10:30 am - 2:30 pm' }
  ];

  return (
    <div className="container mx-auto px-4 py-6 space-y-6 md:space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl md:text-3xl mb-3 font-heading font-bold" style={{ color: 'var(--cafe-green)' }}>
          visit us
        </h1>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Location & Map */}
        <section>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading font-bold text-base md:text-lg">
                <MapPin className="h-4 w-4 md:h-5 md:w-5" style={{ color: 'var(--cafe-green-light)' }} />
                location
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-heading font-bold mb-2 text-sm md:text-base">address</h3>
                <p className="text-muted-foreground text-xs md:text-sm">
                  1709 Tully Rd<br />
                  San Jose, CA 95122<br />
                  United States
                </p>
              </div>

              {/* Embedded Google Map */}
              <div className="aspect-video rounded-lg overflow-hidden">
                <iframe
                  title="BleuMoon Restaurant Map"
                  src="https://www.google.com/maps?q=1709+Tully+Rd,+San+Jose,+CA+95122&output=embed"
                  className="w-full h-full"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Hours & Contact */}
        <section className="space-y-4">
          {/* Hours */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading font-bold text-base md:text-lg">
                <Clock className="h-4 w-4 md:h-5 md:w-5" style={{ color: 'var(--cafe-green-light)' }} />
                hours of operation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {hours.map((hour, index) => (
                  <div key={index} className="flex justify-between items-center py-1 border-b border-border/50 last:border-b-0">
                    <span className="font-medium text-xs md:text-sm">{hour.day}</span>
                    <span className="text-muted-foreground text-xs md:text-sm text-right">{hour.time}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 p-3 bg-accent/10 rounded-lg">
                <p className="text-xs text-muted-foreground">
                  <strong>holiday hours:</strong> please check our instagram for special holiday hours and closures.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Quick Contact */}
          <Card>
            <CardHeader>
              <CardTitle className="font-heading font-bold text-base md:text-lg">quick contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--cafe-green-light)' }} />
                <div className="min-w-0 flex-1">
                  <p className="font-heading font-bold text-xs md:text-sm">email</p>
                  <p className="text-muted-foreground text-xs md:text-sm break-all">lastchaptercafe@gmail.com</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>

      {/* Transportation */}
      <section className="bg-secondary/10 rounded-lg p-4 md:p-6">
        <h2 className="text-lg md:text-xl mb-4 text-center font-heading font-bold" style={{ color: 'var(--cafe-green)' }}>
          getting here
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="text-center">
            <div className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-3 rounded-full flex items-center justify-center" 
                 style={{ backgroundColor: 'var(--cafe-pink-light)' }}>
              <span className="text-base md:text-lg">🚗</span>
            </div>
            <h3 className="font-heading font-bold mb-2 text-sm md:text-base">by car</h3>
            <p className="text-xs text-muted-foreground">
              you can park in the row of spaces along the plaza lot where bleumoon is located, just off tully road.
            </p>
          </div>

          <div className="text-center">
            <div className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-3 rounded-full flex items-center justify-center" 
                 style={{ backgroundColor: 'var(--cafe-pink-light)' }}>
              <span className="text-base md:text-lg">🚶‍♀️</span>
            </div>
            <h3 className="font-heading font-bold mb-2 text-sm md:text-base">find the entrance</h3>
            <p className="text-xs text-muted-foreground">
              the entrance is located behind the fence facing towards tully road.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

