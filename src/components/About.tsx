import React from 'react';
import { Card, CardContent } from './ui/card';
import { Coffee, BookOpen, Heart, Users } from 'lucide-react';

export function About() {
  return (
    <div className="container mx-auto px-4 py-6 space-y-8 md:space-y-12">
      {/* Our Story */}
      <section>
        <h1 className="text-xl md:text-2xl text-center mb-6 font-heading font-bold" style={{ color: 'var(--cafe-green)' }}>
          our story
        </h1>
        <div className="max-w-4xl mx-auto space-y-4 text-sm md:text-base leading-relaxed">
          <p>
            last chapter café was built on the belief that books and coffee are both best enjoyed slowly, with intention. what started as a dream to create a cozy, modern space where people could linger has become a place for connection, whether that's catching up with a friend, discovering your next favorite read, or finding a quiet corner just for yourself.
          </p>
          
          <p>
            to us, a café is more than a place to grab a drink, it's a gathering spot, a safe space, and a piece of the neighborhood's heartbeat.
we bring people together through various events that spark conversation and connection. we lift up fellow small businesses and local creators, collaborating to share their work with our guests. and because community extends beyond our four walls, we regularly host fundraisers and donate to causes that support those in need.
most of all, we strive to make last chapter café a place where everyone feels welcome, valued, and at home.

          </p>
        </div>
      </section>

      {/* Our Values */}
      <section>
        <h2 className="text-lg md:text-xl text-center mb-6 md:mb-8 font-heading font-bold" style={{ color: 'var(--cafe-green)' }}>
          what we believe in
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <Card className="text-center border-accent/50">
            <CardContent className="p-4 md:p-6">
              <Coffee className="h-6 w-6 md:h-8 md:w-8 mx-auto mb-3" style={{ color: 'var(--cafe-green-light)' }} />
              <h3 className="font-heading font-bold mb-2 text-sm md:text-base">quality craft</h3>
              <p className="text-xs text-muted-foreground">
                every cup is made with care, from bean to brew, ensuring excellence in every sip.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center border-accent/50">
            <CardContent className="p-4 md:p-6">
              <BookOpen className="h-6 w-6 md:h-8 md:w-8 mx-auto mb-3" style={{ color: 'var(--cafe-green-light)' }} />
              <h3 className="font-heading font-bold mb-2 text-sm md:text-base">literary discovery</h3>
              <p className="text-xs text-muted-foreground">
                books have the power to transport, transform, and connect us to new perspectives.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center border-accent/50">
            <CardContent className="p-4 md:p-6">
              <Heart className="h-6 w-6 md:h-8 md:w-8 mx-auto mb-3" style={{ color: 'var(--cafe-pink)' }} />
              <h3 className="font-heading font-bold mb-2 text-sm md:text-base">mindful moments</h3>
              <p className="text-xs text-muted-foreground">
                creating space to pause, breathe, and be present in our fast-paced world.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center border-accent/50">
            <CardContent className="p-4 md:p-6">
              <Users className="h-6 w-6 md:h-8 md:w-8 mx-auto mb-3" style={{ color: 'var(--cafe-green-light)' }} />
              <h3 className="font-heading font-bold mb-2 text-sm md:text-base">community connection</h3>
              <p className="text-xs text-muted-foreground">
                fostering genuine relationships and meaningful conversations between neighbors.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="bg-secondary/10 rounded-lg p-4 md:p-6 text-center">
        <h2 className="text-lg md:text-xl mb-4 font-heading font-bold" style={{ color: 'var(--cafe-green)' }}>
          our mission
        </h2>
        <p className="text-sm md:text-base leading-relaxed max-w-3xl mx-auto text-muted-foreground">
          we're here to bring together good drinks, good books, and good company. every cup and every chapter is an invitation to pause, savor, and be present — because the 
          best moments in life shouldn't be rushed.
        </p>
      </section>

{/* Meet the Founder */}
<section>
  <h2
    className="text-lg md:text-xl text-center mb-6 font-heading font-bold"
    style={{ color: 'var(--cafe-green)' }}
  >
    meet our founder
  </h2>
  <div className="max-w-3xl mx-auto">
    <Card className="text-center">
      <CardContent className="p-6 md:p-8">
        {/* Profile Picture */}
        <img
          src="https://i.imgur.com/fbn5TQn.png"
          alt="Founder"
          className="w-24 h-24 md:w-32 md:h-32 rounded-full mx-auto mb-6 object-cover"
        />

        <h3
          className="font-heading font-bold mb-2 text-lg md:text-xl"
          style={{ color: 'var(--cafe-green)' }}
        >
          yvonne lieu
        </h3>

        {/* Bio Section */}
        <div className="space-y-4 text-sm md:text-base leading-relaxed text-muted-foreground">
          <p>
            hi, I'm Yvonne — the heart (and hands) behind last chapter cafe! this little dream of mine started with a love for books, good coffee, and the kind of community spaces that feel like home. I didn't just want another coffee stop, I wanted a place where people could slow down, connect, and feel welcome the moment they walk in.

books, good drinks, and people have always been my favorite trio, and last chapter is where they all come together. think of it as your neighborhood living room: a cozy spot for your morning matcha, a quiet afternoon read, or a night of laughter at book club.

at the end of the day, I believe the best chapters in life are the ones we share and I can't wait to share this one with you!

          </p>
        </div>
      </CardContent>
    </Card>
  </div>
</section>

      {/* Common Questions */}
      <section className="bg-secondary/10 rounded-lg p-4 md:p-6">
        <h2 className="text-lg md:text-xl mb-6 text-center font-heading font-bold" style={{ color: 'var(--cafe-green)' }}>
          common questions
        </h2>
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="grid md:grid-cols-2 gap-4 md:gap-6">
            <div>
              <h4 className="font-heading font-bold mb-2 text-sm md:text-base" style={{ color: 'var(--cafe-green)' }}>
                do you do pick up?
              </h4>
              <p className="text-xs md:text-sm text-muted-foreground">
                at the moment, no. but we will beginning in the fall! check our instagram for updates
              </p>
            </div>
            
            <div>
              <h4 className="font-heading font-bold mb-2 text-sm md:text-base" style={{ color: 'var(--cafe-green)' }}>
                can i work here with my laptop?
              </h4>
              <p className="text-xs md:text-sm text-muted-foreground">
                absolutely! we have free wi-fi our location is perfect for remote work or studying.
              </p>
            </div>
            
            <div>
              <h4 className="font-heading font-bold mb-2 text-sm md:text-base" style={{ color: 'var(--cafe-green)' }}>
                do you host private events?
              </h4>
              <p className="text-xs md:text-sm text-muted-foreground">
                yes! we love hosting pop-ups and small private gatherings. contact us for details.
              </p>
            </div>
            
            <div>
              <h4 className="font-heading font-bold mb-2 text-sm md:text-base" style={{ color: 'var(--cafe-green)' }}>
                are you hiring?
              </h4>
              <p className="text-xs md:text-sm text-muted-foreground">
                we occasionally have openings! follow our instagram or stop by to inquire about current opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}