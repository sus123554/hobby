import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    propertyType: '',
    apartmentType: '',
    commercialType: '',
    budgetRange: '',
    location: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setIsSubmitting(false);
    
    // Reset form after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        propertyType: '',
        apartmentType: '',
        commercialType: '',
        budgetRange: '',
        location: '',
        message: ''
      });
    }, 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
      // Reset dependent fields when property type changes
      ...(name === 'propertyType' && {
        apartmentType: '',
        commercialType: ''
      })
    }));
  };

  const handleWhatsAppClick = () => {
    const phoneNumber = '919876543210'; // Replace with actual WhatsApp business number
    const message = `Hi! I'm interested in your custom wooden furniture and interior services. Here are my project details:

Name: ${formData.fullName || 'Not provided'}
Property Type: ${formData.propertyType || 'Not specified'}
Budget Range: ${formData.budgetRange || 'Not specified'}
Location: ${formData.location || 'Not provided'}

Can you help me with my project?`;
    
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  if (isSubmitted) {
    return (
      <section id="contact" className="section-spacing bg-warm-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="bg-white rounded-lg shadow-sm p-12 border border-wood-200">
              <div className="mb-6">
                <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                <h2 className="text-3xl font-display font-medium text-wood-900 mb-4">
                  Thank You for Reaching Out!
                </h2>
                <p className="text-lg text-warm-700 mb-6">
                  Our team will contact you shortly to discuss your project in detail.
                </p>
                <div className="bg-wood-50 rounded-lg p-6 border border-wood-200">
                  <h3 className="font-medium text-wood-900 mb-2">What happens next?</h3>
                  <ul className="text-warm-700 space-y-2 text-left max-w-md mx-auto">
                    <li>• Our team will review your project details</li>
                    <li>• We'll call you within 24 hours</li>
                    <li>• Schedule a free consultation</li>
                    <li>• Provide a detailed project quote</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="section-spacing bg-warm-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium text-wood-900 mb-4">
            Let's Build Your Dream Space
          </h1>
          <p className="text-lg sm:text-xl text-warm-700 max-w-2xl mx-auto">
            Tell us about your project and our team will get in touch.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8 border border-wood-200">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-wood-800 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-wood-800 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-wood-800 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="+91 98765 43210"
                  />
                </div>

                {/* Property Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="propertyType" className="block text-sm font-medium text-wood-800 mb-2">
                      Type of Property *
                    </label>
                    <select
                      id="propertyType"
                      name="propertyType"
                      required
                      value={formData.propertyType}
                      onChange={handleChange}
                      className="input-field"
                    >
                      <option value="">Select property type</option>
                      <option value="residential">Residential</option>
                      <option value="commercial">Commercial</option>
                    </select>
                  </div>

                  {/* Conditional Apartment Type */}
                  {formData.propertyType === 'residential' && (
                    <div>
                      <label htmlFor="apartmentType" className="block text-sm font-medium text-wood-800 mb-2">
                        Type of Apartment *
                      </label>
                      <select
                        id="apartmentType"
                        name="apartmentType"
                        required
                        value={formData.apartmentType}
                        onChange={handleChange}
                        className="input-field"
                      >
                        <option value="">Select apartment type</option>
                        <option value="2bhk">2 BHK</option>
                        <option value="3bhk">3 BHK</option>
                        <option value="4bhk">4 BHK</option>
                        <option value="5bhk">5 BHK</option>
                        <option value="6bhk">6 BHK</option>
                      </select>
                    </div>
                  )}

                  {/* Conditional Commercial Type */}
                  {formData.propertyType === 'commercial' && (
                    <div>
                      <label htmlFor="commercialType" className="block text-sm font-medium text-wood-800 mb-2">
                        Type of Commercial Unit *
                      </label>
                      <select
                        id="commercialType"
                        name="commercialType"
                        required
                        value={formData.commercialType}
                        onChange={handleChange}
                        className="input-field"
                      >
                        <option value="">Select commercial type</option>
                        <option value="office">Office</option>
                        <option value="factory">Factory</option>
                        <option value="showroom">Showroom</option>
                        <option value="datacenter">Data Center</option>
                        <option value="retail">Retail Outlet</option>
                      </select>
                    </div>
                  )}
                </div>

                {/* Budget Range */}
                <div>
                  <label htmlFor="budgetRange" className="block text-sm font-medium text-wood-800 mb-2">
                    Budget Range (in INR) *
                  </label>
                  <select
                    id="budgetRange"
                    name="budgetRange"
                    required
                    value={formData.budgetRange}
                    onChange={handleChange}
                    className="input-field"
                  >
                    <option value="">Select budget range</option>
                    <option value="15-25">₹15 Lakhs – ₹25 Lakhs</option>
                    <option value="25-35">₹25 Lakhs – ₹35 Lakhs</option>
                    <option value="35-50">₹35 Lakhs – ₹50 Lakhs</option>
                    <option value="50-75">₹50 Lakhs – ₹75 Lakhs</option>
                    <option value="75-100">₹75 Lakhs – ₹1 Crore</option>
                    <option value="100+">Above ₹1 Crore</option>
                  </select>
                </div>

                {/* Location */}
                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-wood-800 mb-2">
                    Project Location / Address *
                  </label>
                  <textarea
                    id="location"
                    name="location"
                    required
                    rows={3}
                    value={formData.location}
                    onChange={handleChange}
                    className="input-field resize-none"
                    placeholder="Enter your project address or location details..."
                  ></textarea>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-wood-800 mb-2">
                    Message / Additional Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="input-field resize-none"
                    placeholder="Tell us more about your project requirements, timeline, specific furniture needs, or any other details..."
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary px-8 py-4 rounded-lg text-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Submitting...' : 'Request a Consultation'}
                </button>

                {/* Note */}
                <p className="text-sm text-warm-600 text-center bg-wood-50 p-4 rounded-lg border border-wood-200">
                  Our team will reach out within 24 hours to discuss your project.
                </p>
              </form>
            </div>
          </div>

          {/* Contact Information & Map */}
          <div className="space-y-8">
            {/* Contact Info */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-wood-200">
              <h3 className="text-xl font-display font-medium text-wood-900 mb-6">Get in Touch</h3>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-wood-100 p-2 rounded-lg">
                    <MapPin className="w-5 h-5 text-wood-700" />
                  </div>
                  <div>
                    <h4 className="font-medium text-wood-900 text-sm">Visit Our Workshop</h4>
                    <p className="text-warm-700 text-sm">
                      123 Craftsman Avenue<br />
                      Woodville, Mumbai 400001
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="bg-wood-100 p-2 rounded-lg">
                    <Phone className="w-5 h-5 text-wood-700" />
                  </div>
                  <div>
                    <h4 className="font-medium text-wood-900 text-sm">Call Us</h4>
                    <p className="text-warm-700 text-sm">
                      +91 98765 43210<br />
                      Mon - Sat: 9:00 AM - 7:00 PM
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="bg-wood-100 p-2 rounded-lg">
                    <Mail className="w-5 h-5 text-wood-700" />
                  </div>
                  <div>
                    <h4 className="font-medium text-wood-900 text-sm">Email Us</h4>
                    <p className="text-warm-700 text-sm">
                      info@craftwoodworks.com
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="bg-wood-100 p-2 rounded-lg">
                    <Clock className="w-5 h-5 text-wood-700" />
                  </div>
                  <div>
                    <h4 className="font-medium text-wood-900 text-sm">Business Hours</h4>
                    <p className="text-warm-700 text-sm">
                      Mon - Sat: 9:00 AM - 7:00 PM<br />
                      Sun: By Appointment
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Google Maps */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-wood-200">
              <h4 className="font-medium text-wood-900 mb-4">Find Our Workshop</h4>
              <div className="aspect-[4/3] rounded-lg overflow-hidden border border-wood-200">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823277!2d72.74109995709657!3d19.08219783958221!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1635959552176!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="CraftWood Works Workshop Location"
                ></iframe>
              </div>
              <p className="text-xs text-warm-600 mt-2">
                Located in the heart of Mumbai, easily accessible by car and public transport.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={handleWhatsAppClick}
          className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
          title="Chat on WhatsApp"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
};

export default Contact;