import React from 'react';

const ContactForm: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-brand-dark">Ready to Grow Your Business?</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">Fill out the form below for a free, no-obligation consultation.</p>
          <div className="mt-4 w-24 h-1 bg-brand-dark mx-auto rounded"></div>
        </div>

        <div className="max-w-3xl mx-auto bg-brand-light p-8 rounded-lg shadow-lg">
          <form action="https://formsubmit.co/thirtyfirstmarketingmedia@gmail.com" method="POST">
            {/* FormSubmit specific hidden inputs */}
            <input type="hidden" name="_subject" value="New Marketing Enquiry from 31st Marketing Media Website!" />
            <input type="hidden" name="_next" value={window.location.href} />
            <input type="hidden" name="_captcha" value="false" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 font-bold mb-2">Full Name</label>
                <input type="text" id="name" name="name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary" placeholder="John Doe" required />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-700 font-bold mb-2">Email Address</label>
                <input type="email" id="email" name="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary" placeholder="you@example.com" required />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                 <div>
                    <label htmlFor="company" className="block text-gray-700 font-bold mb-2">Company Name</label>
                    <input type="text" id="company" name="company" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary" placeholder="Your Company Inc." />
                </div>
                 <div>
                    <label htmlFor="service" className="block text-gray-700 font-bold mb-2">Service of Interest</label>
                    <select id="service" name="service" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary bg-white">
                        <option>Brand Strategy</option>
                        <option>Web Design & Development</option>
                        <option>Content Marketing</option>
                        <option>Social Media Management</option>
                        <option>SEO Optimization</option>
                        <option>PPC Advertising</option>
                        <option>Other</option>
                    </select>
                </div>
            </div>

            <div className="mb-6">
              <label htmlFor="message" className="block text-gray-700 font-bold mb-2">Message</label>
              <textarea id="message" name="message" rows={5} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary" placeholder="Tell us a bit about your project and goals..." required></textarea>
            </div>

            <div className="text-center">
              <button type="submit" className="bg-brand-dark text-white font-bold py-4 px-10 rounded-full text-lg hover:bg-brand-primary transition-all duration-300 transform hover:scale-105">
                Send Enquiry
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;