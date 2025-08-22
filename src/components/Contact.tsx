import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Mail, Instagram, MessageCircle, Clock, MapPin } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('thank you for your message! we\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="container mx-auto px-4 py-6 space-y-6 md:space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl md:text-3xl mb-3 font-heading font-bold" style={{ color: 'var(--cafe-green)' }}>contact us</h1>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Contact Form */}
        <section>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base md:text-lg font-heading font-bold">
                <MessageCircle className="h-4 w-4 md:h-5 md:w-5" style={{ color: 'var(--cafe-green-light)' }} />
                send us a message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="name" className="text-xs md:text-sm">name *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="your name"
                      className="text-xs md:text-sm"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-xs md:text-sm">email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="your.email@example.com"
                      className="text-xs md:text-sm"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="subject" className="text-xs md:text-sm">subject</Label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="what's this about?"
                    className="text-xs md:text-sm"
                  />
                </div>
                
                <div>
                  <Label htmlFor="message" className="text-xs md:text-sm">message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    placeholder="tell us what's on your mind..."
                    rows={4}
                    className="text-xs md:text-sm resize-none"
                  />
                </div>

                <Button type="submit" size="sm" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  send message
                </Button>
              </form>
            </CardContent>
          </Card>
        </section>

        {/* Contact Information */}
        <section className="space-y-4">
          {/* Direct Contact */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base md:text-lg font-heading font-bold">get in touch</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 flex-shrink-0 mt-1" style={{ color: 'var(--cafe-green-light)' }} />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-xs md:text-sm">email</p>
                    <p className="text-muted-foreground text-xs md:text-sm break-all">lastchaptercafe@gmail.com</p>
                    <p className="text-xs text-muted-foreground">we typically respond within 24 hours</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Instagram className="h-4 w-4 flex-shrink-0 mt-1" style={{ color: 'var(--cafe-green-light)' }} />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-xs md:text-sm">instagram</p>
                    <a 
                      href="https://www.instagram.com/lastchaptercafe/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary hover:underline text-xs md:text-sm break-all"
                    >
                      @lastchaptercafe
                    </a>
                    <p className="text-xs text-muted-foreground">follow for daily updates, events, and behind-the-scenes</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base md:text-lg font-heading font-bold">quick info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 flex-shrink-0 mt-1" style={{ color: 'var(--cafe-green-light)' }} />
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-xs md:text-sm">address</p>
                  <p className="text-muted-foreground text-xs md:text-sm">
                    1709 Tully Rd<br />
                    San Jose, CA 95122
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 flex-shrink-0 mt-1" style={{ color: 'var(--cafe-green-light)' }} />
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-xs md:text-sm">fall 2025 business hours</p>
                  <p className="text-muted-foreground text-xs md:text-sm">
                    fri-sun: 10:30 am - 2:30 pm<br />
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>

      {/* Response Time Notice */}
      <section className="text-center">
        <Card className="border-accent bg-accent/5">
          <CardContent className="p-4">
            <h3 className="font-medium mb-2 text-sm md:text-base" style={{ color: 'var(--cafe-green)' }}>
              we value your time
            </h3>
            <p className="text-muted-foreground text-xs md:text-sm">
              we typically respond to emails within 24 hours. for the quickest response, 
              feel free to reach out through instagram dm or email!
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}