import React from 'react';

const CheckIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>;

const WhyChooseUs: React.FC = () => {
    const points = [
        {
            title: 'Data-Driven Strategies',
            description: 'We base our decisions on deep analytics and market research, not guesswork. Every campaign is optimized for maximum ROI.'
        },
        {
            title: 'Client-Centric Approach',
            description: 'Your success is our ultimate goal. We function as a dedicated extension of your team, fully invested in your growth.'
        },
        {
            title: 'Transparent Reporting',
            description: 'You\'ll receive clear, concise reports that show exactly what we\'re doing, why we\'re doing it, and the results we\'re achieving.'
        },
        {
            title: 'Creative Excellence',
            description: 'Our team combines analytical rigor with creative innovation to build brands that stand out and campaigns that captivate.'
        }
    ];

    return (
        <section id="why-us" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-extrabold text-brand-dark">Why Partner With Us?</h2>
                    <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">We're more than just a marketing agency; we're your growth partner.</p>
                    <div className="mt-4 w-24 h-1 bg-brand-dark mx-auto rounded"></div>
                </div>
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    <div className="lg:w-1/2 w-full">
                        <img 
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800&h=600" 
                            alt="Team collaborating on a marketing strategy" 
                            className="rounded-lg shadow-2xl object-cover w-full h-full"
                        />
                    </div>
                    <div className="lg:w-1/2 w-full space-y-8">
                        {points.map((point, index) => (
                            <div key={index} className="flex items-start">
                                <div className="flex-shrink-0 bg-brand-dark p-3 rounded-full mr-5">
                                    <CheckIcon />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-brand-dark">{point.title}</h3>
                                    <p className="text-gray-600 mt-1">{point.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;