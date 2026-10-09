/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect } from "react";
import { Globe } from "lucide-react";
import Image from "next/image";

export function BoardMemberSlider({ members }: { members: any[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    if (!members || members.length <= 1) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % members.length);
    }, 6000); // Change slide every 6 seconds

    return () => clearInterval(interval);
  }, [members]);

  useEffect(() => {
    if (members && members.length > 0) {
      if (!members[currentIndex].imageUrl) {
        setImageLoaded(true);
      } else {
        setImageLoaded(false);
      }
    }
  }, [currentIndex, members]);

  if (!members || members.length === 0) return null;

  const currentMember = members[currentIndex];

  return (
    <div className="relative w-full">
      <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-16 transition-opacity duration-500 ease-in-out">
        <div className="w-full md:w-1/3">
          <div className="relative rounded-full overflow-hidden shadow-2xl bg-white/5 border-4 border-white/10 aspect-square flex items-center justify-center max-w-[300px] w-full mx-auto">
            {currentMember.imageUrl ? (
              <Image 
                src={currentMember.imageUrl} 
                alt={currentMember.name} 
                width={300}
                height={300}
                className="w-full h-full object-cover object-top animate-fade-in"
                key={`img-${currentIndex}`}
                priority={true}
                onLoad={() => setImageLoaded(true)}
              />
            ) : (
              <div className="text-white/30 flex flex-col items-center animate-fade-in">
                <div className="w-20 h-20 rounded-full bg-white/10 mb-4 flex items-center justify-center">
                  <Globe className="w-8 h-8" />
                </div>
                <p className="text-sm">Photo N/A</p>
              </div>
            )}
          </div>
        </div>
        
        <div className="w-full md:w-2/3 min-h-[250px] flex flex-col justify-center">
          <div 
            key={`bio-${currentIndex}`}
            className={`transition-all duration-700 ease-out transform ${
              imageLoaded ? "translate-x-0 opacity-100" : "translate-x-12 opacity-0"
            }`}
          >
            <div className="text-lg text-white/90 font-medium italic leading-relaxed mb-8">
              {currentMember.message ? (
                <div dangerouslySetInnerHTML={{ __html: currentMember.message }} />
              ) : (
                "Our chapter's strength lies in its people — dedicated volunteers, seasoned mentors, and passionate newcomers who believe that better project management leads to a better Nepal."
              )}
            </div>
            <div>
              <h4 className="text-2xl font-bold text-white mb-1">{currentMember.name}</h4>
              <p className="text-white/60 text-lg">{currentMember.role}</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Dots Indicator */}
      {members.length > 1 && (
        <div className="absolute -bottom-12 left-0 right-0 flex justify-center gap-3">
          {members.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-3 h-3 rounded-full transition-all ${
                idx === currentIndex ? "bg-white scale-125" : "bg-white/30 hover:bg-white/50"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
