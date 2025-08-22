import React, { useState } from 'react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Menu } from 'lucide-react';
import logo from 'figma:asset/f0026001149f87c9c146822cf2a42766f76d2582.png';

interface HeaderProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export function Header({ activeSection, onSectionChange }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'home' },
    { id: 'menu', label: 'menu' },
    { id: 'books', label: 'books' },
    { id: 'events', label: 'events' },
    { id: 'about', label: 'about' },
    { id: 'visit', label: 'visit us' },
    { id: 'contact', label: 'contact' },
  ];

  const handleMobileNavClick = (sectionId: string) => {
    onSectionChange(sectionId);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b" style={{ backgroundColor: '#054B2A' }}>
      <div className="container mx-auto px-4">
        <div className="flex h-28 items-center justify-between">
          <button 
            onClick={() => onSectionChange('home')}
            className="flex items-center"
          >
            <img src={logo} alt="last chapter café" className="h-24 w-auto" />
          </button>
          
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant={activeSection === item.id ? "secondary" : "ghost"}
                onClick={() => onSectionChange(item.id)}
                className={
                  activeSection === item.id 
                    ? "bg-white text-black hover:bg-white/90" 
                    : "text-white hover:bg-white/10 hover:text-white"
                }
              >
                {item.label}
              </Button>
            ))}
          </nav>

          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="p-2 text-white hover:bg-white/10"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <SheetHeader>
                  <SheetTitle className="font-heading font-bold" style={{ color: 'var(--cafe-green)' }}>
                    last chapter café
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col space-y-4 mt-8">
                  {navItems.map((item) => (
                    <Button
                      key={item.id}
                      variant={activeSection === item.id ? "default" : "ghost"}
                      onClick={() => handleMobileNavClick(item.id)}
                      className={
                        activeSection === item.id
                          ? "justify-start w-full" 
                          : "justify-start w-full text-left"
                      }
                      style={
                        activeSection === item.id
                          ? { backgroundColor: 'var(--cafe-pink)', color: 'var(--accent-foreground)' }
                          : {}
                      }
                    >
                      {item.label}
                    </Button>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}