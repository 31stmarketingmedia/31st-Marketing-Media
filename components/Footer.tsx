import React from 'react';

const TwitterIcon = () => <svg role="img" viewBox="0 0 24 24" className="w-6 h-6 fill-current"><title>Twitter</title><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.223.085a4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>;
const LinkedInIcon = () => <svg role="img" viewBox="0 0 24 24" className="w-6 h-6 fill-current"><title>LinkedIn</title><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg>;
const FacebookIcon = () => <svg role="img" viewBox="0 0 24 24" className="w-6 h-6 fill-current"><title>Facebook</title><path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.732 0 1.325-.593 1.325-1.325V1.325C24 .593 23.407 0 22.675 0z"/></svg>;
const InstagramIcon = () => <svg role="img" viewBox="0 0 24 24" className="w-6 h-6 fill-current"><title>Instagram</title><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.784.305-1.455.717-2.126 1.387S.935 3.356.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.784.718 1.455 1.387 2.126s1.342.935 2.126 1.387c.765.297 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.261 2.913-.558.784-.306 1.455-.718 2.126-1.387s.935-1.342 1.387-2.126c.297-.765.499-1.636.558-2.913.06-1.277.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.261-2.148-.558-2.913-.306-.784-.718-1.455-1.387-2.126S20.644.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.06 1.17-.249 1.805-.413 2.227a3.48 3.48 0 01-.896 1.382c-.42.419-.82.679-1.381.896-.422.164-1.057.36-2.227.413-1.266.057-1.646.07-4.85.07s-3.585-.015-4.85-.074c-1.17-.06-1.805-.249-2.227-.413a3.482 3.482 0 01-1.382-.896c-.419-.42-.679-.82-1.381-.896-.164-.422-.36-1.057-.413-2.227-.057-1.266-.07-1.646-.07-4.85s.015-3.585.074-4.85c.06-1.17.249-1.805.413-2.227.217-.562.477-.96.896-1.382.42-.419.819-.679 1.381-.896.422-.164 1.057-.36 2.227-.413C8.415 2.175 8.797 2.16 12 2.16zm0 5.482A4.36 4.36 0 1012 16.36a4.36 4.36 0 000-8.718zm0 7.164A2.803 2.803 0 1112 9.197a2.803 2.803 0 010 5.61zM18.822 4.159a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"/></svg>;


const Footer: React.FC = () => {
    const navLinks = [
        { name: 'Services', href: '#services' },
        { name: 'Why Us', href: '#why-us' },
        { name: 'About', href: '#about' },
        { name: 'Testimonials', href: '#testimonials' },
        { name: 'Contact', href: '#contact' },
    ];

    const socialLinks = [
        { name: 'Facebook', href: 'https://facebook.com/31st Marketing Media', icon: <FacebookIcon/> },
        { name: 'Instagram', href: 'https://instagram.com/31stmarketingmedia', icon: <InstagramIcon/> },
        { name: 'LinkedIn', href: 'https://linkedin.com/company/31st-marketing-media', icon: <LinkedInIcon/> },
        { name: 'Twitter', href: 'https://twitter.com/31st_Marketing', icon: <TwitterIcon/> },
    ]

    const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <footer className="bg-brand-dark text-white pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="md:col-span-2">
                        <img src="/logo.png" alt="31st Marketing Media Logo" className="h-14 w-auto mb-4 filter invert" />
                        <p className="text-gray-400 max-w-md">Your dedicated partner in digital growth. We combine strategy, creativity, and technology to help your brand thrive in a competitive world.</p>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4 tracking-wider text-white">Quick Links</h4>
                        <ul className="space-y-2">
                            {navLinks.map(link => (
                                <li key={link.name}>
                                    <a href={link.href} onClick={(e) => handleLinkClick(e, link.href)} className="text-gray-400 hover:text-white transition-colors duration-300">{link.name}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-lg font-semibold mb-4 tracking-wider text-white">Connect</h4>
                        <div className="flex space-x-4">
                           {socialLinks.map(link => (
                               <a key={link.name} href={link.href} aria-label={link.name} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300">
                                   {link.icon}
                               </a>
                           ))}
                        </div>
                         <div className="text-gray-400 mt-4 space-y-2">
                            <p><a href="mailto:thirtyfirstmarketingmedia@gmail.com" className="hover:text-white">thirtyfirstmarketingmedia@gmail.com</a></p>
                            <p><a href="tel:+67578552784" className="hover:text-white">+675 78552784</a></p>
                            <p><a href="tel:+67581592733" className="hover:text-white">+675 81592733</a></p>
                         </div>
                    </div>
                </div>
                <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-500">
                    <p>&copy; {new Date().getFullYear()} 31st Marketing Media. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;