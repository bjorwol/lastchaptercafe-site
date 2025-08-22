import React from 'react';
import newLogo from 'figma:asset/808875e675e3aa06baa9ee8ab1e798e3e19828fd.png';

interface LastChapterLogoProps {
  className?: string;
}

export function LastChapterLogo({ className = "" }: LastChapterLogoProps) {
  return (
    <img 
      src={newLogo}
      alt="Last Chapter Café - where every sip meets a story"
      className={className}
      style={{
        width: 'auto',
        height: 'auto',
        maxWidth: '100%',
        maxHeight: '100%'
      }}
    />
  );
}