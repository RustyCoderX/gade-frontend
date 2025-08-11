import React, { useState } from 'react';
import { Send, CheckCircle, User, Mail, MessageSquare, Phone } from 'lucide-react';

const LegalQueryForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    queryType: '',
    query: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const queryTypes = [
    'Criminal Law',
    'Property Law',
    'Family Law',
    'Civil Rights',
    'Cyber Crime',
    'Other'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after success message
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', queryType: '', query: '' });
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center animate-scale-in">
          <div className="bg-white rounded-2xl shadow-xl p-12">
            <div className="bg-success rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-navy-primary mb-4">Query Submitted Successfully!</h2>
            <p className="text-text-secondary text-lg">
              Thank you for your inquiry. Our legal experts will review your query and respond within 24 hours.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12 animate-fade-in">
        <h2 className="text-4xl md:text-5xl font-bold text-navy-primary mb-4">
          Get Legal Consultation
        </h2>
        <p className="text-xl text-text-secondary max-w-3xl mx-auto">
          Submit your legal query and get expert advice from qualified legal professionals.
          All consultations are confidential and handled with utmost care.
        </p>
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 animate-scale-in">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div className="relative">
              <label className="block text-sm font-medium text-text-primary mb-2">
                Full Name *
              </label>
              <div className="relative">
                <User className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${
                  focusedField === 'name' ? 'text-blue-accent-primary' : 'text-gray-400'
                }`} />
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg transition-all duration-300 focus:outline-none ${
                    focusedField === 'name' 
                      ? 'border-blue-accent-primary shadow-lg transform scale-[1.02]' 
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                  placeholder="Enter your full name"
                />
              </div>
            </div>

            {/* Email Field */}
            <div className="relative">
              <label className="block text-sm font-medium text-text-primary mb-2">
                Email Address *
              </label>
              <div className="relative">
                <Mail className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${
                  focusedField === 'email' ? 'text-blue-accent-primary' : 'text-gray-400'
                }`} />
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg transition-all duration-300 focus:outline-none ${
                    focusedField === 'email' 
                      ? 'border-blue-accent-primary shadow-lg transform scale-[1.02]' 
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                  placeholder="Enter your email address"
                />
              </div>
            </div>

            {/* Phone Field */}
            <div className="relative">
              <label className="block text-sm font-medium text-text-primary mb-2">
                Phone Number
              </label>
              <div className="relative">
                <Phone className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 transition-colors duration-300 ${
                  focusedField === 'phone' ? 'text-blue-accent-primary' : 'text-gray-400'
                }`} />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('phone')}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg transition-all duration-300 focus:outline-none ${
                    focusedField === 'phone' 
                      ? 'border-blue-accent-primary shadow-lg transform scale-[1.02]' 
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                  placeholder="Enter your phone number"
                />
              </div>
            </div>

            {/* Query Type */}
            <div className="relative">
              <label className="block text-sm font-medium text-text-primary mb-2">
                Query Type *
              </label>
              <select
                name="queryType"
                required
                value={formData.queryType}
                onChange={handleInputChange}
                onFocus={() => setFocusedField('queryType')}
                onBlur={() => setFocusedField(null)}
                className={`w-full px-4 py-3 border-2 rounded-lg transition-all duration-300 focus:outline-none ${
                  focusedField === 'queryType' 
                    ? 'border-blue-accent-primary shadow-lg transform scale-[1.02]' 
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <option value="">Select query type</option>
                {queryTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* Query Field */}
            <div className="relative">
              <label className="block text-sm font-medium text-text-primary mb-2">
                Legal Query *
              </label>
              <div className="relative">
                <MessageSquare className={`absolute left-3 top-3 w-5 h-5 transition-colors duration-300 ${
                  focusedField === 'query' ? 'text-blue-accent-primary' : 'text-gray-400'
                }`} />
                <textarea
                  name="query"
                  required
                  rows={5}
                  value={formData.query}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('query')}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg transition-all duration-300 focus:outline-none resize-none ${
                    focusedField === 'query' 
                      ? 'border-blue-accent-primary shadow-lg transform scale-[1.02]' 
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                  placeholder="Describe your legal query in detail..."
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-accent-primary hover:bg-blue-accent-hover disabled:opacity-50 text-white py-4 rounded-lg font-bold text-lg transition-all duration-300 hover:scale-[1.02] flex items-center justify-center space-x-2 shadow-lg"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Submit Query</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-text-secondary text-center">
              <strong>Note:</strong> All submissions are confidential and will be reviewed by qualified legal experts. 
              Response time is typically within 24 hours during business days.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalQueryForm;