import React from 'react';

const MailIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 inline-block text-brand-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;
const PhoneIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 inline-block text-brand-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>;

const About: React.FC = () => {
    return (
        <section id="about" className="py-20 bg-brand-light">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-extrabold text-brand-dark">About the Founder</h2>
                    <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">The visionary leader behind 31st Marketing Media.</p>
                    <div className="mt-4 w-24 h-1 bg-brand-dark mx-auto rounded"></div>
                </div>
                <div className="flex flex-col lg:flex-row items-center justify-center gap-12 bg-white p-10 rounded-lg shadow-xl">
                    <div className="lg:w-1/3 w-full flex justify-center">
                        <img 
                            src="/malcolm-kewa-profile.jpg"
                            alt="Malcolm Kewa, CEO and Founder of 31st Marketing Media" 
                            className="rounded-full shadow-2xl object-cover w-64 h-64 lg:w-80 lg:h-80 border-8 border-white"
                        />
                    </div>
                    <div className="lg:w-2/3 w-full">
                        <h3 className="text-3xl font-bold text-brand-dark mb-2">Malcolm Kewa</h3>
                        <p className="text-xl font-semibold text-brand-secondary mb-4">CEO and Founder of 31st Marketing Media</p>
                        <p className="text-gray-700 leading-relaxed mb-6">
                            Malcolm Kewa is the visionary founder and CEO of 31st Marketing Media, a pioneering digital content marketing company specializing in AI-driven solutions. With a deep passion for technology and innovation, Malcolm has steered 31st Marketing Media to the forefront of digital marketing by integrating artificial intelligence with creative content creation. His expertise spans across social media advertising, blogging, affiliate marketing, video and animation production, and the development of AI applications. Committed to revolutionizing digital marketing through automation and efficiency, Malcolm's leadership is driving 31st Marketing Media towards becoming a global leader in the industry.
                        </p>
                        <div className="border-t border-gray-200 pt-6">
                             <h4 className="text-xl font-bold text-brand-dark mb-4">Contact Details</h4>
                             <div className="space-y-3 text-gray-600">
                                <p><MailIcon /><a href="mailto:thirtyfirstmarketingmedia@gmail.com" className="hover:text-brand-primary">thirtyfirstmarketingmedia@gmail.com</a></p>
                                <p><MailIcon /><a href="mailto:thirtyfirstmarketingmedia@outlook.com" className="hover:text-brand-primary">thirtyfirstmarketingmedia@outlook.com</a></p>
                                <p><PhoneIcon />+675 78552784</p>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
