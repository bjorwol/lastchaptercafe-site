import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Home } from './components/Home';
import { Menu } from './components/Menu';
import { Books } from './components/Books';
import { Events } from './components/Events';
import { About } from './components/About';
import { Visit } from './components/Visit';
import { Contact } from './components/Contact';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
    // Scroll to top when changing sections
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <Home onSectionChange={handleSectionChange} />;
      case 'menu':
        return <Menu />;
      case 'books':
        return <Books />;
      case 'events':
        return <Events onSectionChange={handleSectionChange} />;
      case 'about':
        return <About />;
      case 'visit':
        return <Visit />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onSectionChange={handleSectionChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header activeSection={activeSection} onSectionChange={handleSectionChange} />
      <main>
        {renderSection()}
      </main>
      
      {/* Footer */}
      <footer style={{ backgroundColor: '#054B2A' }} className="text-primary-foreground py-8 md:py-12 mt-12 md:mt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            <div className="sm:col-span-2 lg:col-span-1">
              <h3 className="font-medium mb-3 md:mb-4 text-white text-sm md:text-base">last chapter café</h3>
              <p className="text-xs md:text-sm text-primary-foreground/80 leading-relaxed">
                where every sip meets a story. a cozy corner for connection, creativity, and slowing down.
              </p>
            </div>
            
            <div>
              <h4 className="font-medium mb-3 md:mb-4 text-white text-sm md:text-base">quick links</h4>
              <div className="space-y-2 text-xs md:text-sm">
                <button 
                  onClick={() => handleSectionChange('menu')}
                  className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  menu
                </button>
                <button 
                  onClick={() => handleSectionChange('books')}
                  className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  books
                </button>
                <button 
                  onClick={() => handleSectionChange('events')}
                  className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  events
                </button>
                <button 
                  onClick={() => handleSectionChange('about')}
                  className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  about
                </button>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium mb-3 md:mb-4 text-white text-sm md:text-base">contact</h4>
              <div className="space-y-1 md:space-y-2 text-xs md:text-sm text-primary-foreground/80">
                <p>1709 tully rd</p>
                <p>san jose, ca 95122</p>
                <p className="break-all">lastchaptercafe [at] gmail [dot] com</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium mb-3 md:mb-4 text-white text-sm md:text-base">hours</h4>
              <div className="space-y-1 text-xs md:text-sm text-primary-foreground/80">
                <p>fri-sun: 10:30 am - 2:30 pm</p>
              </div>
              <div className="mt-3 md:mt-4">
                <a 
                  href="https://www.instagram.com/lastchaptercafe/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-xs md:text-sm"
                >
                  follow @lastchaptercafe
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-primary-foreground/20 mt-6 md:mt-8 pt-6 md:pt-8 text-center text-xs md:text-sm text-primary-foreground/80">
            <p>&copy; 2025 last chapter café. all rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}