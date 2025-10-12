import React from "react";

const services = [
  { title: "Residential Cleaning", description: "Regular or one-time home cleaning." },
  { title: "Office/Commercial Cleaning", description: "Daily or weekly cleaning for offices and stores." },
  { title: "Move-in/Move-out Cleaning", description: "Ensure spotless properties when moving." },
  { title: "Deep Cleaning", description: "Complete cleaning of kitchens, bathrooms, and entire home." },
  { title: "Carpet/Window Cleaning", description: "Professional carpet care and sparkling windows." },
  { title: "Specialty Services", description: "Post-construction deep cleaning, babysitting during cleaning." },
];

const Services = () => {
  return (
    <section className="py-20 container mx-auto">
      <h2 className="text-4xl font-bold text-primary text-center mb-12">Our Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
            <h3 className="text-2xl font-semibold text-primary mb-2">{service.title}</h3>
            <p className="text-gray-700">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
