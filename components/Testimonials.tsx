import React from 'react';

const StarIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);

interface TestimonialCardProps {
    quote: string;
    author: string;
    company: string;
    avatar: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ quote, author, company, avatar }) => (
    <div className="bg-white p-8 rounded-lg shadow-lg flex flex-col items-center text-center max-w-md mx-auto border border-gray-100">
        <img src={avatar} alt={author} className="w-20 h-20 rounded-full mb-6 border-4 border-brand-dark"/>
        <div className="flex text-brand-accent mb-4">
            {[...Array(5)].map((_, i) => <StarIcon key={i} className="w-5 h-5"/>)}
        </div>
        <p className="text-gray-600 italic mb-6">"{quote}"</p>
        <div className="font-bold text-brand-dark">{author}</div>
        <div className="text-gray-500">{company}</div>
    </div>
);

const testimonialsData = [
    {
        quote: "Working with 31st Marketing Media transformed our online presence. Their strategic approach to SEO and content doubled our organic traffic in just six months. Highly recommended!",
        author: "Jane Doe",
        company: "CEO, Tech Innovators",
        avatar: "https://i.pravatar.cc/150?img=1"
    },
    {
        quote: "The team is incredibly creative and responsive. They designed a new website for us that not only looks amazing but has also improved our conversion rates by 40%. A true partner in our success.",
        author: "John Smith",
        company: "Founder, Creative Solutions",
        avatar: "https://i.pravatar.cc/150?img=2"
    },
    {
        quote: "Their social media management is top-notch. They've grown our community and engagement significantly, turning followers into loyal customers. We couldn't be happier with the results.",
        author: "Samantha Lee",
        company: "Marketing Director, Lifestyle Co.",
        avatar: "https://i.pravatar.cc/150?img=3"
    },
];

const Testimonials: React.FC = () => {
    return (
        <section id="testimonials" className="py-20 bg-brand-light">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-extrabold text-brand-dark">What Our Clients Say</h2>
                    <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">We're proud to have built lasting partnerships with amazing businesses.</p>
                     <div className="mt-4 w-24 h-1 bg-brand-dark mx-auto rounded"></div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {testimonialsData.map((testimonial, index) => (
                        <TestimonialCard key={index} {...testimonial} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;