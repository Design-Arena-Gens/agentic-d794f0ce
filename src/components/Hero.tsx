'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const gradientRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const words = [
      'Ramblings', 'Thoughts', 'Ideas', 'Musings', 'Streams',
      'of', 'Consciousness', 'Whispers', 'Dreams', 'Fragments',
      'Notions', 'Concepts', 'Beliefs', 'Opinions', 'Stories',
      'Tales', 'Myths', 'Legends', 'Fables', 'Parables',
    ];

    const createWord = () => {
      const wordElement = document.createElement('span');
      wordElement.innerText = words[Math.floor(Math.random() * words.length)];
      wordElement.className = 'absolute whitespace-nowrap text-lg md:text-xl lg:text-2xl';
      container.appendChild(wordElement);
      return wordElement;
    };

    const animateWord = (word: HTMLElement) => {
      gsap.set(word, {
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        opacity: 0,
        scale: Math.random() * 0.5 + 0.5,
        color: `hsl(${Math.random() * 360}, 70%, 80%)`,
      });

      gsap.to(word, {
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        opacity: Math.random() * 0.5 + 0.2,
        scale: Math.random() * 0.5 + 0.5,
        duration: Math.random() * 10 + 5,
        ease: 'none',
        repeat: -1,
        yoyo: true,
        delay: Math.random() * 2,
      });
    };

    const wordElements = Array.from({ length: 50 }, createWord);
    wordElements.forEach(animateWord);

    // Animate gradient background
    gsap.to(gradientRef.current, {
      backgroundPosition: '200% 200%',
      duration: 20,
      ease: 'linear',
      repeat: -1,
      yoyo: true,
    });

    // Mouse interaction
    const handleMouseMove = (event: MouseEvent) => {
      const { clientX, clientY } = event;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const dx = clientX - centerX;
      const dy = clientY - centerY;

      wordElements.forEach((word) => {
        gsap.to(word, {
          x: `+=${dx * 0.01}`,
          y: `+=${dy * 0.01}`,
          ease: 'power2.out',
        });
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      wordElements.forEach((word) => word.remove());
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden bg-gray-900">
      <div
        ref={gradientRef}
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(45deg, #0f0c29, #302b63, #24243e)',
          backgroundSize: '400% 400%',
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-white z-10 pointer-events-none">
          Ramblings
        </h1>
      </div>
    </div>
  );
};

export default Hero;
