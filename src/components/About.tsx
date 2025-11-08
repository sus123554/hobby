import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Users, Hammer, Leaf, Clock, CheckCircle } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Award,
      title: "Quality Craftsmanship",
      description: "Every piece is meticulously crafted by skilled artisans with attention to detail that shows in the finished product."
    },
    {
      icon: Leaf,
      title: "Premium Materials",
      description: "We source only the finest hardwoods and sustainable materials to ensure durability and natural beauty."
    },
    {
      icon: Users,
      title: "Customer-Focused",
      description: "Your vision guides our work. We collaborate closely to bring your ideas to life exactly as you imagine."
    },
    {
      icon: Clock,
      title: "Timely Delivery",
      description: "We respect your timeline and deliver projects on schedule without compromising on quality or craftsmanship."
    }
  ];

  const achievements = [
    "Over 2,000 satisfied customers",
    "500+ custom furniture pieces created",
    "200+ complete interior projects",
    "Zero compromise on quality standards",
    "Sustainable sourcing practices",
    "Award-winning craftsmanship"
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-900 mb-6">
            About CraftWood Works
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            For over 20 years, we've been crafting exceptional custom wooden furniture, kitchen cabinets, doors, and interior paneling solutions. 
            Our commitment to quality wood craftsmanship and customer satisfaction has made us a trusted partner for 
            homeowners, builders, and interior designers seeking premium wooden furniture and custom interiors.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h3 className="text-2xl sm:text-3xl font-light text-gray-900 mb-6">
              Our Story
            </h3>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Founded in 2003, CraftWood Works began as a small family workshop specializing in custom wooden furniture. 
                Our mission was simple: create beautiful, functional wooden furniture, kitchen cabinets, and interior solutions 
                that stand the test of time. What started with a passion for quality wood craftsmanship has grown into a 
                full-service custom interior solutions company.
              </p>
              <p>
                Over two decades, we've perfected our wood craftsmanship techniques, expanded our capabilities in custom furniture, 
                kitchen cabinets, wooden doors, and wall paneling, while building lasting relationships with customers who value 
                quality and authenticity. Every wooden piece we create tells a story of dedication, skill, and attention to detail.
              </p>
              <p>
                Today, we're proud to serve residential and commercial clients with custom wooden doors, kitchen cabinets, 
                wall paneling, bespoke furniture, and complete interior transformations. Our workshop combines traditional 
                wood craftsmanship techniques with modern precision to deliver exceptional custom wooden furniture and interior solutions.
              </p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="aspect-[4/3] sm:aspect-[3/2] lg:aspect-[4/3] overflow-hidden rounded-lg">
              <img
                src="https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg"
                alt="Expert craftsman working on custom wooden furniture in workshop"
                className="w-full h-full object-cover"
                loading="lazy"
                width="600"
                height="450"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[4/3] overflow-hidden rounded-lg">
                <img
                  src="https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg"
                  alt="Premium wood materials and tools in furniture workshop"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  width="300"
                  height="225"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-lg">
                <img
                  src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg"
                  alt="Finished custom wooden furniture and cabinet pieces"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  width="300"
                  height="225"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <h3 className="text-3xl font-light text-gray-900 text-center mb-12">
            Our Values
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-gray-800" />
                </div>
                <h4 className="text-lg font-medium text-gray-900 mb-3">{value.title}</h4>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements Section */}
        <div className="bg-gray-50 rounded-lg p-8 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-light text-gray-900 mb-6">
                20+ Years of Excellence
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Two decades of dedication to quality craftsmanship has earned us the trust of thousands 
                of customers. From single furniture pieces to complete interior transformations, we've 
                consistently delivered exceptional results that exceed expectations.
              </p>
              
              <div className="space-y-3">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="aspect-[4/3] overflow-hidden rounded-lg">
              <img
                src="https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg"
                alt="Beautiful wooden interior showcase"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Process Section */}
        <div className="text-center mb-16">
          <h3 className="text-3xl font-light text-gray-900 mb-12">
            Our Process
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-gray-900 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h4 className="text-lg font-medium text-gray-900 mb-3">Consultation</h4>
              <p className="text-gray-600">
                We start with understanding your vision, space, and requirements through detailed consultation.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-gray-900 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h4 className="text-lg font-medium text-gray-900 mb-3">Design & Planning</h4>
              <p className="text-gray-600">
                Our team creates detailed designs and plans, selecting the perfect materials for your project.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-gray-900 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h4 className="text-lg font-medium text-gray-900 mb-3">Crafting & Installation</h4>
              <p className="text-gray-600">
                Expert craftsmen bring your vision to life with precision installation and finishing touches.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gray-900 text-white rounded-lg p-8">
          <h3 className="text-2xl font-medium mb-4">
            Ready to Start Your Project?
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Let our 20+ years of experience bring your vision to life. From concept to completion, 
            we're here to create something beautiful and lasting for your space.
          </p>
          <Link
            to="/contact"
            className="bg-white text-gray-900 px-8 py-3 font-medium hover:bg-gray-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-900"
          >
            Get Your Free Consultation
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;