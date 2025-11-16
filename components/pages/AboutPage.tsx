
import React, { useState, useEffect, useRef } from 'react';
import AnimatedSection from '../AnimatedSection';
import { TwitterIcon, LinkedInIcon, GlobeIcon } from '../icons/Socials';
import { SparklesIcon, HeartIcon, BriefcaseIcon, LightBulbIcon, ShieldCheckIcon, XMarkIcon } from '../icons/Icons';
import CTABanner from '../CTABanner';

// --- Data for the page ---
export interface TeamMember {
    name: string;
    role: string;
    imageUrl: string;
    bio: string;
    detailedBio: string;
    social: {
        linkedin?: string;
        twitter?: string;
        website?: string;
    };
}
export const teamMembers: TeamMember[] = [
    {
        name: 'Lisa Thompson',
        role: 'Customer Success Manager',
        imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop',
        bio: 'Dedicated to ensuring customer satisfaction and success with a proactive approach to client support.',
        detailedBio: "With over 8 years in client-facing roles, Lisa is an expert at building and maintaining strong relationships. She excels at understanding customer needs and translating them into actionable feedback for the product team, ensuring our solutions consistently exceed expectations. Her proactive support strategies have led to a 30% increase in client retention.",
        social: { linkedin: '#', twitter: '#' },
    },
    {
        name: 'Laura Davis',
        role: 'COO',
        imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop',
        bio: 'Operations specialist with a background in scaling startups, ensuring smooth and efficient company operations.',
        detailedBio: "Laura's expertise lies in optimizing operational workflows and driving strategic growth. She has a proven track record of scaling tech companies from seed stage to series B, implementing data-driven processes that enhance productivity and profitability. Her leadership ensures Jinubify runs like a well-oiled machine.",
        social: { linkedin: '#', twitter: '#', website: '#' },
    },
    {
        name: 'Tom White',
        role: 'Head of Product',
        imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
        bio: 'Passionate product manager focused on delivering user-centric solutions that meet market needs.',
        detailedBio: "Tom lives at the intersection of user needs and business goals. With a deep understanding of market trends and a passion for intuitive design, he leads the product roadmap, transforming complex ideas into elegant, user-friendly features. He is the driving force behind Jinubify's innovative product suite.",
        social: { linkedin: '#', twitter: '#', website: '#' },
    },
    {
        name: 'James Wilson',
        role: 'CTO',
        imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
        bio: 'Technical guru with a passion for developing scalable and secure cloud-based applications.',
        detailedBio: "James is a seasoned technologist with a passion for building robust, scalable, and secure systems. His expertise spans across cloud architecture, cybersecurity, and full-stack development. He leads our engineering team with a focus on clean code, agile methodologies, and fostering a culture of technical excellence.",
        social: { linkedin: '#', twitter: '#' },
    },
    {
        name: 'Sarah Williams',
        role: 'Director of Sales',
        imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop',
        bio: 'Sales strategist with a proven track record of building strong relationships and driving revenue growth.',
        detailedBio: "Sarah is a results-oriented sales leader with a talent for forging strategic partnerships and expanding market reach. She combines her deep industry knowledge with a customer-first approach to build and mentor a high-performing sales team that consistently surpasses targets and drives revenue growth.",
        social: { linkedin: '#', twitter: '#', website: '#' },
    },
    {
        name: 'David Miller',
        role: 'Lead Software Engineer',
        imageUrl: 'https://images.unsplash.com/photo-1557862921-37829c790f19?q=80&w=400&auto=format&fit=crop',
        bio: 'Senior developer with a knack for solving complex architectural challenges and mentoring teams.',
        detailedBio: "As a lead engineer, David is a master of solving intricate technical puzzles. He architects and develops the core components of our platform, ensuring they are performant, reliable, and scalable. He is also a dedicated mentor, guiding junior developers and promoting best practices across the team.",
        social: { linkedin: '#', twitter: '#', website: '#' },
    },
    {
        name: 'Emily Johnson',
        role: 'Marketing',
        imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop',
        bio: 'Marketing expert specializing in digital strategies and brand growth for SaaS products.',
        detailedBio: "Emily is a creative and data-driven marketer who specializes in creating compelling brand narratives. Her expertise in SEO, content strategy, and multi-channel campaigns has been instrumental in growing Jinubify's online presence and establishing it as a thought leader in the industry.",
        social: { linkedin: '#', twitter: '#', website: '#' },
    },
    {
        name: 'Jillie Bernard',
        role: 'Founder & CEO',
        imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
        bio: 'Visionary leader with 15+ years of experience, driving innovative SaaS solutions in the tech industry.',
        detailedBio: "Jillie founded Jinubify with a vision to revolutionize the SaaS landscape. A natural leader and innovator, she sets the company's strategic direction, inspires the team, and champions a culture of creativity and customer obsession. Her leadership is the guiding force behind our success.",
        social: { linkedin: '#', twitter: '#', website: '#' },
    },
];

const rotations = ['rotate-3', '-rotate-2', 'rotate-2', '-rotate-3', 'rotate-1', '-rotate-2', 'rotate-3', '-rotate-1'];
const marqueeMembers = teamMembers.map((member, i) => ({
    imageUrl: member.imageUrl,
    rotation: rotations[i % rotations.length],
}));

const marqueeMembersRow1 = marqueeMembers.slice(0, 4);
const marqueeMembersRow2 = marqueeMembers.slice(4);

const differentiators = [
    {
      icon: <BriefcaseIcon className="h-8 w-8 text-blue-500" />,
      title: 'Proven Expertise',
      description: 'Our team brings years of industry experience, ensuring every project is guided by deep knowledge and strategic insight.'
    },
    {
      icon: <LightBulbIcon className="h-8 w-8 text-blue-500" />,
      title: 'Relentless Innovation',
      description: 'We are committed to leveraging cutting-edge technology and creative thinking to deliver innovative, future-proof solutions.'
    },
    {
      icon: <ShieldCheckIcon className="h-8 w-8 text-blue-500" />,
      title: 'Client-Centric Success',
      description: 'Your success is our ultimate metric. We build lasting partnerships focused on delivering measurable results and tangible value.'
    }
];

const coreValues = [
    {
      icon: <SparklesIcon className="h-8 w-8 text-blue-500" />,
      title: 'Innovation at Heart',
      description: 'We constantly push the boundaries of technology to deliver cutting-edge, creative solutions.'
    },
    {
      icon: <HeartIcon className="h-8 w-8 text-blue-500" />,
      title: 'Customer-Centric',
      description: 'Our clients are our partners. We are deeply committed to understanding and achieving their goals.'
    },
    {
      icon: <BriefcaseIcon className="h-8 w-8 text-blue-500" />,
      title: 'Unwavering Excellence',
      description: 'We uphold the highest standards of quality and professionalism in everything we do.'
    }
];

const stats = [
    { value: 150, label: 'Projects Completed' },
    { value: 95, label: 'Happy Clients (%)' },
    { value: 10, label: 'Years of Experience' },
    { value: 8, label: 'Team Members' }
];

// --- Custom Hooks ---
const useCountUp = (ref: React.RefObject<HTMLElement>, end: number, duration = 2000) => {
    const [count, setCount] = useState(0);
    
    const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    let start = 0;
                    const startTime = performance.now();
                    
                    const animateCount = (timestamp: number) => {
                        const elapsedTime = timestamp - startTime;
                        const progress = Math.min(elapsedTime / duration, 1);
                        const easedProgress = easeOutCubic(progress);

                        const currentNum = Math.floor(easedProgress * (end - start) + start);
                        setCount(currentNum);
                        
                        if (progress < 1) {
                            requestAnimationFrame(animateCount);
                        } else {
                            setCount(end);
                        }
                    };
                    requestAnimationFrame(animateCount);
                    observer.disconnect();
                }
            },
            { threshold: 0.5 }
        );

        const currentRef = ref.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, [ref, end, duration]);

    return count;
};


// --- Subcomponents ---

const AboutHero: React.FC = () => (
    <div className="relative isolate overflow-hidden bg-white dark:bg-slate-900 py-24 sm:py-32">
        <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
            <div className="mx-auto max-w-2xl">
                <p className="text-base font-semibold leading-7 text-blue-600 dark:text-blue-400">Our Mission</p>
                <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400">
                    Pioneering Digital Excellence
                </h1>
                <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-400">
                    We are a passionate team dedicated to building innovative solutions that empower businesses and individuals to achieve their goals in an ever-evolving digital world.
                </p>
            </div>
        </div>
    </div>
);

const StatCard: React.FC<{ value: number; label: string }> = ({ value, label }) => {
    const ref = useRef<HTMLSpanElement>(null);
    const count = useCountUp(ref, value);
    
    return (
        <div className="flex flex-col items-center">
            <span ref={ref} className="text-4xl sm:text-5xl font-extrabold tracking-tight text-blue-600 dark:text-blue-400">
                {count}{label.includes('%') && '%'}
            </span>
            <span className="mt-1 text-base text-slate-500 dark:text-slate-400">{label.replace(' (%)', '')}</span>
        </div>
    );
};

const ValueCard: React.FC<typeof coreValues[0]> = ({ icon, title, description }) => (
    <div className="text-center p-8 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/50 transition-all duration-300 shadow-lg shadow-slate-500/5 hover:-translate-y-2">
      <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 dark:bg-blue-900/40">
        {icon}
      </div>
      <h3 className="mt-6 text-xl font-bold text-slate-900 dark:text-slate-100">{title}</h3>
      <p className="mt-2 text-slate-600 dark:text-slate-400">{description}</p>
    </div>
);

const TeamMemberCard: React.FC<{ member: TeamMember; onClick: () => void }> = ({ member, onClick }) => (
    <button
        onClick={onClick}
        className="group relative flex flex-col text-center bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-700/50 transition-all duration-300 hover:border-blue-500/50 hover:-translate-y-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-50 dark:focus:ring-offset-slate-900"
    >
        <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-blue-500 via-transparent to-indigo-500 opacity-0 group-hover:opacity-60 transition-opacity duration-300 pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col items-center flex-grow">
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-slate-200 dark:border-slate-700 group-hover:border-blue-500/50 transition-colors duration-300">
                <img 
                    loading="lazy" 
                    className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110" 
                    src={member.imageUrl} 
                    alt={`Headshot of ${member.name}`} 
                />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-4">{member.name}</h3>
            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">{member.role}</p>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-4 flex-grow">{member.bio}</p>
        </div>
    </button>
);

const TeamMemberModal: React.FC<{ member: TeamMember; onClose: () => void }> = ({ member, onClose }) => {
    const [isClosing, setIsClosing] = useState(false);
    const modalContentRef = useRef<HTMLDivElement>(null);
    const parallaxBgRef = useRef<HTMLDivElement>(null);

    const handleClose = () => {
        setIsClosing(true);
        setTimeout(() => {
            onClose();
        }, 300); // Animation duration must match CSS
    };

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                handleClose();
            }
        };

        const handleMouseMove = (e: MouseEvent) => {
            if (!modalContentRef.current || !parallaxBgRef.current) return;
            
            const { clientX, clientY } = e;
            const { left, top, width, height } = modalContentRef.current.getBoundingClientRect();
            
            const x = (clientX - left - width / 2) / (width / 2);
            const y = (clientY - top - height / 2) / (height / 2);
    
            const parallaxX = x * -8;
            const parallaxY = y * -8;
    
            parallaxBgRef.current.style.transform = `translateX(${parallaxX}px) translateY(${parallaxY}px) scale(1.1)`;
        };

        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            document.body.style.overflow = 'auto';
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('mousemove', handleMouseMove);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div 
            className={`fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 dark:bg-black/80 backdrop-blur-sm ${isClosing ? 'animate-fade-out' : 'animate-fade-in'}`}
            onClick={handleClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`modal-title-${member.name}`}
        >
            <div 
                ref={modalContentRef}
                className={`relative bg-white dark:bg-slate-800 w-full max-w-lg m-4 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 ${isClosing ? 'animate-zoom-out' : 'animate-zoom-in'} overflow-hidden`}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Parallax Background */}
                <div
                    ref={parallaxBgRef}
                    className="absolute inset-[-20px] bg-cover bg-center transition-transform duration-300 ease-out"
                    style={{ backgroundImage: `url(${member.imageUrl})` }}
                >
                    <div className="absolute inset-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-md"></div>
                </div>

                <div className="relative p-6 sm:p-8">
                    <button 
                        onClick={handleClose}
                        className="absolute top-4 right-4 p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-700 rounded-full transition-colors z-20"
                        aria-label="Close modal"
                    >
                        <XMarkIcon className="w-5 h-5"/>
                    </button>
                    <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6">
                        <img loading="lazy" src={member.imageUrl} alt={member.name} className="w-28 h-28 rounded-full flex-shrink-0 object-cover border-4 border-white dark:border-slate-700 shadow-lg" />
                        <div className="flex-grow">
                            <h2 id={`modal-title-${member.name}`} className="text-2xl font-bold text-slate-900 dark:text-white">{member.name}</h2>
                            <p className="text-base text-blue-600 dark:text-blue-400 font-semibold">{member.role}</p>
                            <div className="flex items-center justify-center sm:justify-start space-x-4 mt-2">
                                {member.social.linkedin && <a href={member.social.linkedin} className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors" aria-label={`${member.name}'s LinkedIn profile`}><LinkedInIcon className="w-5 h-5" /></a>}
                                {member.social.twitter && <a href={member.social.twitter} className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors" aria-label={`${member.name}'s Twitter profile`}><TwitterIcon className="w-5 h-5" /></a>}
                                {member.social.website && <a href={member.social.website} className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors" aria-label={`${member.name}'s Website`}><GlobeIcon className="w-5 h-5" /></a>}
                            </div>
                        </div>
                    </div>
                    <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                        <p className="text-slate-600 dark:text-slate-300 whitespace-pre-wrap">{member.detailedBio}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};


// --- Main About Page Component ---

const AboutPage: React.FC = () => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  const handleOpenModal = (member: TeamMember) => {
    setSelectedMember(member);
  };

  const handleCloseModal = () => {
    setSelectedMember(null);
  };

  return (
    <div className="animate-fade-in">
      <AboutHero />

      <main>
        {/* Our Story Section */}
        <div className="py-16 sm:py-24 bg-white dark:bg-slate-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <AnimatedSection>
                    <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
                        <div className="relative">
                            <div className="absolute -left-8 -top-8 w-48 h-48 bg-blue-50 dark:bg-slate-800 rounded-full blur-3xl"></div>
                            <img loading="lazy" className="rounded-2xl shadow-xl relative" src="https://picsum.photos/seed/office/600/400" alt="A modern and collaborative office space" />
                        </div>
                        <div className="mt-12 lg:mt-0">
                            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 sm:text-4xl">
                                Our Story: From a Simple Idea to a Digital Powerhouse
                            </h2>
                            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
                                Founded in 2024, Jinubify was born from a desire to bridge the gap between technology and user experience. We believe that powerful tools should be accessible to everyone, and our mission is to create software that is not only functional but also a joy to use.
                            </p>
                            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
                                Our team of developers, designers, and strategists works collaboratively to bring cutting-edge ideas to life, pushing the boundaries of what's possible in the digital landscape.
                            </p>
                        </div>
                    </div>
                </AnimatedSection>
            </div>
        </div>

        {/* By The Numbers Section */}
        <div className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-800/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <AnimatedSection>
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 sm:text-4xl">
                            By The Numbers
                        </h2>
                        <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400">
                            Our track record speaks for itself. We are proud of the work we've done and the results we've delivered.
                        </p>
                    </div>
                    <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
                       {stats.map(stat => <StatCard key={stat.label} value={stat.value} label={stat.label} />)}
                    </div>
                </AnimatedSection>
            </div>
        </div>

        {/* Why Choose Jinubify? Section */}
        <div className="py-16 sm:py-24 bg-white dark:bg-slate-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <AnimatedSection>
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 sm:text-4xl">
                            Why Choose Jinubify?
                        </h2>
                        <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400">
                            We blend expertise with a passion for innovation to deliver unparalleled results for our clients.
                        </p>
                        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                            {differentiators.map((item) => (
                               <ValueCard key={item.title} {...item} />
                            ))}
                        </div>
                    </div>
                </AnimatedSection>
            </div>
        </div>

        {/* Our Core Values Section */}
         <div className="py-16 sm:py-24 bg-slate-50 dark:bg-slate-800/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <AnimatedSection>
                    <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 sm:text-4xl">
                        Our Core Values
                    </h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400">
                        The principles that guide our work and define our company culture.
                    </p>
                    <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                        {coreValues.map((item) => (
                           <ValueCard key={item.title} {...item} />
                        ))}
                    </div>
                    </div>
                </AnimatedSection>
            </div>
        </div>
        
        {/* Team Section */}
        <div className="bg-slate-50 dark:bg-slate-900 py-16 sm:py-24 overflow-hidden">
            <AnimatedSection>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">Meet our Team</h2>
                    <p className="mt-4 max-w-3xl mx-auto text-lg text-slate-600 dark:text-slate-400">
                        A diverse team of passionate professionals with unique skills driving innovation and excellence in every project.
                    </p>
                </div>
                
                <div className="mt-12 relative space-y-6">
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-transparent to-slate-50 dark:from-slate-900 dark:via-transparent dark:to-slate-900 z-10"></div>
                     <div className="marquee">
                        <div className="marquee-content space-x-6">
                            {[...marqueeMembersRow1, ...marqueeMembersRow1].map((member, index) => (
                                <div key={`row1-${index}`} className="flex-shrink-0">
                                  <img
                                      loading="lazy"
                                      src={member.imageUrl}
                                      alt="Photo of a Jinubify team member"
                                      className={`w-40 h-40 object-cover rounded-2xl shadow-lg ${member.rotation} transition-transform duration-300 hover:scale-105 hover:rotate-0`}
                                  />
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="marquee">
                        <div className="marquee-content-reverse space-x-6">
                            {[...marqueeMembersRow2, ...marqueeMembersRow2].map((member, index) => (
                                <div key={`row2-${index}`} className="flex-shrink-0">
                                  <img
                                      loading="lazy"
                                      src={member.imageUrl}
                                      alt="Photo of a Jinubify team member"
                                      className={`w-40 h-40 object-cover rounded-2xl shadow-lg ${member.rotation} transition-transform duration-300 hover:scale-105 hover:rotate-0`}
                                  />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {teamMembers.map((member) => (
                           <TeamMemberCard key={member.name} member={member} onClick={() => handleOpenModal(member)} />
                        ))}
                    </div>
                </div>
            </AnimatedSection>
        </div>
      </main>

      <CTABanner />
      
      {selectedMember && (
        <TeamMemberModal member={selectedMember} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default AboutPage;
