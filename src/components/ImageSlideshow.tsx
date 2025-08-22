import React, { useState, useEffect } from 'react';

export function ImageSlideshow() {
  const images = [
    {
      src: 'https://i.imgur.com/C54Rn8W.jpeg',
      alt: 'Matcha drinks and powder',
    },
    {
      src: 'https://i.imgur.com/MIFVTvC.jpeg',
      alt: 'matcha & friends',
    },
    {
      src: 'https://i.imgur.com/Oh7psfP.jpeg',
      alt: 'whisked matcha',
    },
    {
      src: 'https://i.imgur.com/sIgTL1n.jpeg',
      alt: 'matcha & flowers',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative h-96 md:h-[600px] lg:h-[700px] overflow-hidden">
      <div 
        className="flex transition-transform duration-500 ease-in-out h-full"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((image, index) => (
          <div key={index} className="min-w-full h-full relative">
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20"></div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentIndex ? 'bg-white' : 'bg-white/50'
            }`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
}