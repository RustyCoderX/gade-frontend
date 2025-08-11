import React from 'react';
import { Scale, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Quick Links',
      links: [
        { name: 'IPC Sections', href: '#ipc-reference' },
        { name: 'Legal Search', href: '#search' },
        { name: 'Ask AI Assistant', href: '#chatbot' },
        { name: 'Submit Query', href: '#contact' },
      ]
    },
    {
      title: 'Legal Resources',
      links: [
        { name: 'Criminal Law Guide', href: '#' },
        { name: 'Property Law Basics', href: '#' },
        { name: 'Family Law Overview', href: '#' },
        { name: 'Legal Procedures', href: '#' },
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'FAQ', href: '#' },
        { name: 'Legal Consultation', href: '#' },
        { name: 'Emergency Help', href: '#' },
        { name: 'Terms of Service', href: '#' },
      ]
    }
  ];

  const contactInfo = [
    { icon: Mail, text: 'support@legalease.com', href: 'mailto:support@legalease.com' },
    { icon: Phone, text: '+91 9876543210', href: 'tel:+919876543210' },
    { icon: MapPin, text: 'New Delhi, India', href: '#' },
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', color: 'hover:text-blue-600' },
    { icon: Twitter, href: '#', color: 'hover:text-blue-400' },
    { icon: Linkedin, href: '#', color: 'hover:text-blue-700' },
    { icon: Instagram, href: '#', color: 'hover:text-pink-500' },
  ];

  return (
    <footer className="bg-navy-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-5 md:grid-cols-2 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-gold-primary p-3 rounded-lg">
                <Scale className="w-8 h-8 text-navy-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">LegalEase</h3>
                <p className="text-gray-300 text-sm">IPC Section Advisory</p>
              </div>
            </div>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              Your trusted companion for understanding Indian Penal Code sections, 
              legal procedures, and getting expert legal advice. Making law accessible 
              and understandable for everyone.
            </p>

            {/* Contact Information */}
            <div className="space-y-3">
              {contactInfo.map((contact, index) => (
                <a
                  key={index}
                  href={contact.href}
                  className="flex items-center space-x-3 text-gray-300 hover:text-gold-primary transition-colors duration-300 group"
                >
                  <contact.icon className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                  <span>{contact.text}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Footer Sections */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="text-lg font-bold mb-4 text-gold-primary">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-white transition-colors duration-300 hover:underline"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8">
            <p className="text-gray-300 text-sm">
              © {currentYear} LegalEase. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-gray-300">
              <a href="#" className="hover:text-white transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Cookie Policy</a>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <span className="text-gray-300 text-sm mr-2">Follow us:</span>
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                className={`text-gray-400 ${social.color} transition-all duration-300 hover:scale-125 p-2 rounded-full hover:bg-white/10`}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 pt-6 border-t border-gray-700">
          <p className="text-xs text-gray-400 text-center leading-relaxed">
            <strong>Disclaimer:</strong> This platform provides general legal information and should not be considered as legal advice. 
            For specific legal matters, please consult with qualified legal professionals. The information provided here is for 
            educational purposes only and may not reflect the most current legal developments.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;