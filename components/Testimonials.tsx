
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { StarIcon, ChevronLeftIcon, ChevronRightIcon, QuoteIcon } from './icons/Icons';

export const testimonials = [
  {
    name: 'Sanblu Ajiech',
    title: 'Director, Luxorld (Kampala)',
    avatar: 'https://images.unsplash.com/photo-1531123414780-f74242c2b052?q=80&w=400&auto=format&fit=crop',
    text: 'Their commitment to quality and proactive communication made them a standout partner. Jinubify didn\'t just deliver a product; they delivered a solution that exceeded our expectations and drove real business results.',
    stars: 5,
  },
  {
    name: 'Sarah Williams',
    title: 'Marketing Director, Creative Minds',
    avatar: 'https://picsum.photos/seed/testimonial2/100/100',
    text: 'Working with the Jinubify team has been a game-changer. Their strategic counseling and expertise in digital marketing led to a 200% increase in our online engagement. Highly recommended!',
    stars: 5,
  },
  {
    name: 'James Rodriguez',
    title: 'CEO, Tech Innovators',
    avatar: 'https://picsum.photos/seed/testimonial3/100/100',
    text: 'The mobile app they developed for us is flawless. It\'s intuitive, fast, and has received overwhelmingly positive feedback from our users. Their development process was transparent and efficient from start to finish.',
    stars: 5,
  },
  {
    name: 'Emily Chen',
    title: 'Founder, The Style Hub',
    avatar: 'https://picsum.photos/seed/testimonial4/100/100',
    text: 'Jinubify\'s branding and design work gave our startup the professional and compelling identity we needed to stand out. Their creative vision and attention to detail were exceptional.',
    stars: 5,
  },
  {
    name: 'Michael Thompson',
    title: 'Operations Manager, Global Logistics',
    avatar: 'https://picsum.photos/seed/testimonial5/100/100',
    text: 'The cloud migration project they handled for us was executed with precision and professionalism. We experienced zero downtime, and our systems are now more scalable and secure than ever before.',
    stars: 5,
  },
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetTimeout = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(goToNext, 6000);

    return () => {
      resetTimeout();
    };
  }, [currentIndex, goToNext, resetTimeout]);
  
  const getCardClassName = (index: number) => {
    const total = testimonials.length;
    const offset = index - currentIndex;

    if (offset === 0) {
      return 'opacity-100 scale-100 z-20'; // Active
    }
    
    // Previous card
    if (offset === -1 || (currentIndex === 0 && index === total - 1)) {
        return 'opacity-50 scale-90 -translate-x-full z-10';
    }
    
    // Next card
    if (offset === 1 || (currentIndex === total - 1 && index === 0)) {
        return 'opacity-50 scale-90 translate-x-full z-10';
    }

    // Hidden cards
    return 'opacity-0 scale-75 z-0';
  };

  return (
    <div className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-800/50 overflow-hidden" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 pb-2">
            What Our Clients Say
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-500 dark:text-slate-400">
            We're proud to have partnered with amazing businesses. Here's what they think about our work.
          </p>
        </div>

        <div 
          className="mt-12 relative h-96 flex items-center justify-center"
          onMouseEnter={resetTimeout}
          onMouseLeave={() => timeoutRef.current = setTimeout(goToNext, 6000)}
        >
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className={`absolute w-full max-w-xl px-4 transition-all duration-500 ease-in-out ${getCardClassName(index)}`}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="relative p-8 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/50 shadow-xl shadow-blue-500/5 text-center">
                 <QuoteIcon className="absolute top-6 left-6 h-16 w-16 text-slate-100 dark:text-slate-700/50" />
                <div className="relative z-10">
                    <img loading="lazy" className="w-16 h-16 rounded-full mx-auto" src={testimonial.avatar} alt={testimonial.name} />
                     <p className="mt-6 text-lg text-slate-700 dark:text-slate-300">"{testimonial.text}"</p>
                    <div className="mt-6">
                      <div className="font-semibold text-slate-900 dark:text-white">{testimonial.name}</div>
                      <div className="text-slate-500 dark:text-slate-400 text-sm">{testimonial.title}</div>
                    </div>
                     <div className="mt-4 flex justify-center">
                        {Array.from({ length: testimonial.stars }).map((_, i) => (
                          <StarIcon key={i} className="w-5 h-5 text-yellow-400" />
                        ))}
                    </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
         <div className="flex items-center justify-center space-x-8 mt-8">
            <button
                onClick={() => setCurrentIndex((currentIndex - 1 + testimonials.length) % testimonials.length)}
                className="p-3 rounded-full bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-600 shadow-md transition transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-50 dark:focus:ring-offset-slate-800/50 focus:ring-blue-500"
                aria-label="Previous testimonial"
            >
                <ChevronLeftIcon className="h-6 w-6" />
            </button>
            <div className="flex justify-center space-x-2">
                {testimonials.map((_, index) => (
                    <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                        currentIndex === index ? 'w-6 bg-blue-500' : 'w-2.5 bg-slate-300 dark:bg-slate-600 hover:bg-slate-400 dark:hover:bg-slate-500'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
            <button
                onClick={goToNext}
                className="p-3 rounded-full bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-600 shadow-md transition transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-50 dark:focus:ring-offset-slate-800/50 focus:ring-blue-500"
                aria-label="Next testimonial"
            >
                <ChevronRightIcon className="h-6 w-6" />
            </button>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
