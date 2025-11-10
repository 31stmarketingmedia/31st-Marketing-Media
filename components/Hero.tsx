import React from 'react';

const Hero: React.FC = () => {
    const handleCTAClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section
            id="home"
            className="relative bg-cover bg-center text-brand-dark min-h-[70vh] flex items-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&q=80&w=1920&h=1080')" }}
        >
            <div className="absolute inset-0 bg-white/70"></div>
            <div className="container mx-auto px-6 relative z-10">
                 <div className="max-w-3xl">
                    <p className="text-xl md:text-2xl text-brand-secondary font-serif mb-4">For consistent communication.</p>
                    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 tracking-tight font-serif italic">
                        Innovative Marketing Strategies
                    </h1>
                    <p className="text-lg md:text-xl max-w-2xl mb-8 text-gray-600">
                        We craft data-driven marketing strategies that build meaningful connections and deliver measurable results. Let's grow your business, together.
                    </p>
                    <a
                        href="#contact"
                        onClick={handleCTAClick}
                        className="bg-brand-dark text-white font-bold py-4 px-10 rounded-full text-lg hover:bg-brand-primary transition-all duration-300 transform hover:scale-105 inline-block"
                    >
                        Schedule a Free Consultation
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;