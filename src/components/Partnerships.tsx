import React, { useState } from 'react';
import { Users, Award, Clock, Shield, Building2, CheckCircle, ArrowRight } from 'lucide-react';

const Partnerships = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    partnershipType: '',
    projectVolume: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Partnership inquiry submitted:', formData);
    alert('Thank you for your partnership inquiry! We\'ll get back to you within 24 hours.');
    setFormData({
      companyName: '',
      contactPerson: '',
      email: '',
      phone: '',
      partnershipType: '',
      projectVolume: '',
      message: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const benefits = [
    {
      icon: Users,
      title: "Dedicated Account Management",
      description: "Your own project manager to ensure seamless communication and timely delivery for all your projects."
    },
    {
      icon: Award,
      title: "Volume Pricing",
      description: "Competitive rates for multiple projects with flexible payment terms and bulk discounts."
    },
    {
      icon: Clock,
      title: "Priority Scheduling",
      description: "Fast-track processing and priority installation scheduling to meet your project deadlines."
    },
    {
      icon: Shield,
      title: "Extended Warranties",
      description: "Comprehensive coverage and dedicated support for all commercial and residential installations."
    }
  ];

  const caseStudyHighlights = [
    "Custom executive desks and conference tables",
    "Built-in storage solutions and filing systems",
    "Reception area furniture and wall paneling",
    "Break room cabinetry and storage",
    "Completed in 6 weeks with zero delays"
  ];

  return (
    <section id="partnerships" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Professional Introduction */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-light text-gray-900 mb-6">
            Partner with CraftWood Works
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            We collaborate with builders, architects, and interior design agencies to deliver exceptional 
            wooden furniture and interior solutions. Our partnership program is designed to support your 
            projects with reliable quality, competitive pricing, and dedicated service.
          </p>
        </div>

        {/* Partnership Benefits */}
        <div className="mb-20">
          <h3 className="text-2xl font-medium text-gray-900 text-center mb-12">
            Why Partner with Us?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-8 h-8 text-gray-800" />
                </div>
                <h4 className="text-lg font-medium text-gray-900 mb-3">{benefit.title}</h4>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Case Study Section */}
        <div className="bg-gray-50 rounded-lg p-8 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-4">
                <Building2 className="w-6 h-6 text-gray-800 mr-3" />
                <span className="text-sm font-medium text-gray-600 uppercase tracking-wide">Case Study</span>
              </div>
              <h3 className="text-3xl font-light text-gray-900 mb-6">
                Corporate Office Transformation
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We partnered with Sterling Architecture to furnish a 15,000 sq ft corporate headquarters 
                in Manhattan. The project required custom executive furniture, conference room solutions, 
                and employee workspace furnishing for 200+ staff members.
              </p>
              
              <div className="space-y-3 mb-6">
                {caseStudyHighlights.map((highlight, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{highlight}</span>
                  </div>
                ))}
              </div>

              <div className="bg-white p-4 rounded border-l-4 border-gray-800">
                <p className="text-gray-800 font-medium mb-2">Project Results:</p>
                <p className="text-gray-600">
                  "CraftWood Works delivered exceptional quality on time and within budget. 
                  Their attention to detail and professional service made them our go-to partner 
                  for all wooden furniture needs."
                </p>
                <p className="text-sm text-gray-500 mt-2">— Sarah Mitchell, Sterling Architecture</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="aspect-[4/3] overflow-hidden rounded-lg">
                <img
                  src="https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg"
                  alt="Corporate office with custom wooden furniture"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[4/3] overflow-hidden rounded-lg">
                  <img
                    src="https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg"
                    alt="Executive conference room"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-lg">
                  <img
                    src="https://images.pexels.com/photos/2062431/pexels-photo-2062431.jpeg"
                    alt="Custom office storage solutions"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Partnership Inquiry Form */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-light text-gray-900 mb-4">
              Start a Partnership
            </h3>
            <p className="text-lg text-gray-600">
              Ready to work together? Fill out the form below and our partnership team will contact you within 24 hours.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-2">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    id="companyName"
                    name="companyName"
                    required
                    value={formData.companyName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                    placeholder="Your company name"
                  />
                </div>
                
                <div>
                  <label htmlFor="contactPerson" className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Person *
                  </label>
                  <input
                    type="text"
                    id="contactPerson"
                    name="contactPerson"
                    required
                    value={formData.contactPerson}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                    placeholder="Your full name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                    placeholder="your@company.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="partnershipType" className="block text-sm font-medium text-gray-700 mb-2">
                    Partnership Type *
                  </label>
                  <select
                    id="partnershipType"
                    name="partnershipType"
                    required
                    value={formData.partnershipType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                  >
                    <option value="">Select partnership type</option>
                    <option value="general-contractor">General Contractor</option>
                    <option value="interior-design">Interior Design Agency</option>
                    <option value="architecture">Architecture Firm</option>
                    <option value="real-estate">Real Estate Developer</option>
                    <option value="builder">Custom Home Builder</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="projectVolume" className="block text-sm font-medium text-gray-700 mb-2">
                    Monthly Project Volume
                  </label>
                  <select
                    id="projectVolume"
                    name="projectVolume"
                    value={formData.projectVolume}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                  >
                    <option value="">Select volume</option>
                    <option value="1-3">1-3 projects</option>
                    <option value="4-10">4-10 projects</option>
                    <option value="11-25">11-25 projects</option>
                    <option value="25+">25+ projects</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Tell us about your needs *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-all"
                  placeholder="Describe your typical projects, timeline requirements, and what you're looking for in a partnership..."
                ></textarea>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  type="submit"
                  className="flex-1 bg-gray-900 text-white px-8 py-4 rounded font-medium hover:bg-gray-800 transition-colors duration-200 flex items-center justify-center space-x-2"
                >
                  <span>Submit Partnership Inquiry</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  className="flex-1 border-2 border-gray-900 text-gray-900 px-8 py-4 rounded font-medium hover:bg-gray-900 hover:text-white transition-colors duration-200"
                >
                  Download Partnership Guide
                </button>
              </div>
            </form>

            <div className="mt-6 p-4 bg-gray-50 rounded">
              <p className="text-sm text-gray-600">
                <strong>Next Steps:</strong> After submitting this form, our partnership team will review your 
                information and schedule a call within 24 hours to discuss pricing, timelines, and how we can 
                support your projects.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partnerships;