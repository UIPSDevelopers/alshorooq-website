import React from "react";

const pricingPlans = [
  { name: "Basic Cleaning", price: "AED 100", description: "Standard residential cleaning." },
  { name: "Deep Cleaning", price: "AED 250", description: "Full house deep cleaning." },
  { name: "Office Cleaning", price: "AED 150", description: "Weekly or daily office cleaning." },
];

const Pricing = () => {
  return (
    <section className="py-20 container mx-auto text-center">
      <h2 className="text-4xl font-bold text-primary mb-12">Pricing Plans</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {pricingPlans.map((plan, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
            <h3 className="text-2xl font-semibold text-primary mb-2">{plan.name}</h3>
            <p className="text-xl font-bold mb-2">{plan.price}</p>
            <p className="text-gray-700">{plan.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
