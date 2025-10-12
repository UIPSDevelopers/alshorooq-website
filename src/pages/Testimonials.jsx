import React from "react";

const testimonials = [
  { name: "Sarah A.", message: "Excellent cleaning service! My home has never been cleaner." },
  { name: "Omar K.", message: "Professional and reliable staff. Highly recommend." },
  { name: "Lina M.", message: "Affordable pricing and flexible scheduling. Love it!" },
];

const Testimonials = () => {
  return (
    <section className="py-20 container mx-auto">
      <h2 className="text-4xl font-bold text-primary text-center mb-12">What Our Customers Say</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
            <p className="text-gray-700 mb-4">"{t.message}"</p>
            <h4 className="font-semibold text-primary">{t.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
