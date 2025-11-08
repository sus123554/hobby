import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const projects = [
    {
      title: "Modern Kitchen Cabinet Remodel",
      category: "Kitchen Cabinets",
      image: "https://images.pexels.com/photos/2089698/pexels-photo-2089698.jpeg",
      description: "Complete kitchen transformation with custom oak kitchen cabinets, matching island, and built-in pantry storage. Premium wood construction with modern design elements and soft-close hardware."
    },
    {
      title: "Custom Bedroom Furniture Set",
      category: "Custom Furniture",
      image: "https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg",
      description: "Handcrafted wooden furniture including built-in wardrobes, bedside tables, and accent wall paneling in rich walnut finish. Complete bedroom furniture solution with matching wood tones."
    },
    {
      title: "Handcrafted Wooden Entry Door",
      category: "Wooden Doors",
      image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg",
      description: "Custom mahogany wooden door with decorative glass panels and matching sidelights. Traditional craftsmanship meets modern security features in this stunning entrance solution."
    },
    {
      title: "Contemporary Wood Wall Paneling",
      category: "Wall Paneling",
      image: "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg",
      description: "Modern wood wall paneling with integrated shelving and hidden storage compartments. Custom interior paneling that transforms living spaces with natural wood beauty and functionality."
    },
    {
      title: "Executive Office Furniture Suite",
      category: "Custom Furniture",
      image: "https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg",
      description: "Custom wooden office furniture including executive desk, bookshelf system, and filing cabinets. Professional workspace designed for productivity with premium wood construction."
    },
    {
      title: "Luxury Bathroom Cabinets",
      category: "Kitchen Cabinets",
      image: "https://images.pexels.com/photos/2062431/pexels-photo-2062431.jpeg",
      description: "Custom bathroom cabinets and vanity with moisture-resistant wood construction, soft-close drawers, and integrated lighting. Elegant storage solution for modern bathrooms."
    }
  ];

  const categories = ["All", "Kitchen Cabinets", "Wooden Doors", "Wall Paneling", "Custom Furniture"];

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  const openModal = (index: number) => {
    setSelectedProject(index);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <section id="portfolio" className="section-spacing bg-white">
      <div className="max-w-7xl mx-auto container-padding">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="heading-responsive font-display font-medium text-wood-900 mb-4">
            Our Portfolio
          </h2>
          <p className="text-responsive text-warm-700 max-w-3xl mx-auto mb-8">
            Explore our finest custom wooden furniture, kitchen cabinets, doors, and interior paneling projects. 
            Each piece showcases our commitment to quality craftsmanship and attention to detail.
          </p>
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  activeCategory === category
                    ? 'bg-wood-700 text-warm-50'
                    : 'bg-wood-100 text-wood-700 hover:bg-wood-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        
        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.title}
              className="card group cursor-pointer overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              onClick={() => openModal(projects.findIndex(p => p.title === project.title))}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} - Custom wooden furniture and interior project showcase`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  width="400"
                  height="300"
                />
              </div>
              <div className="p-6">
                <div className="mb-2">
                  <span className="text-xs font-medium text-wood-600 uppercase tracking-wide">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-lg font-display font-medium text-wood-900 mb-3 group-hover:text-wood-700 transition-colors">
                  {project.title}
                </h3>
                <p className="text-warm-700 text-sm leading-relaxed line-clamp-3">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-warm-600 text-lg">No projects found in this category.</p>
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="card p-8">
            <h3 className="text-2xl font-display font-medium text-wood-900 mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-warm-700 mb-6 max-w-2xl mx-auto">
              Let our expertise bring your vision to life. From custom wooden furniture to complete interior transformations, 
              we're here to create something beautiful and lasting for your space.
            </p>
            <Link
              to="/contact"
              className="btn-primary px-8 py-3 rounded-lg"
            >
              Get Your Free Quote
            </Link>
          </div>
        </div>
      </div>
      
      {/* Modal */}
      {selectedProject !== null && (
        <div 
          className="fixed inset-0 bg-wood-900/80 backdrop-blur-sm flex items-center justify-center z-50 p-4" 
          onClick={closeModal}
        >
          <div 
            className="bg-warm-50 max-w-4xl max-h-[90vh] overflow-y-auto relative rounded-lg shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 bg-warm-50/90 hover:bg-warm-50 p-2 rounded-full z-10 transition-colors shadow-sm"
            >
              <X className="w-6 h-6 text-wood-800" />
            </button>
            <img
              src={projects[selectedProject].image}
              alt={`${projects[selectedProject].title} - Detailed view of custom wooden furniture project`}
              className="w-full h-96 object-cover"
              loading="lazy"
              width="800"
              height="400"
            />
            <div className="p-8">
              <span className="text-wood-600 text-sm font-medium uppercase tracking-wide">
                {projects[selectedProject].category}
              </span>
              <h3 className="text-3xl font-display font-medium text-wood-900 mb-4 mt-2">
                {projects[selectedProject].title}
              </h3>
              <p className="text-warm-700 text-lg leading-relaxed">
                {projects[selectedProject].description}
              </p>
              <div className="mt-6 pt-6 border-t border-wood-200">
                <Link
                  to="/contact"
                  onClick={closeModal}
                  className="btn-primary px-6 py-3 rounded-lg"
                >
                  Request Similar Project
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;