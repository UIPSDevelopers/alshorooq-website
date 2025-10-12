import { useState } from "react";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! We'll contact you soon.");
    console.log(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md max-w-lg mx-auto space-y-4">
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        className="border rounded-md p-2 w-full"
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        className="border rounded-md p-2 w-full"
        required
      />
      <input
        type="text"
        name="phone"
        placeholder="Phone"
        value={formData.phone}
        onChange={handleChange}
        className="border rounded-md p-2 w-full"
        required
      />
      <select
        name="service"
        value={formData.service}
        onChange={handleChange}
        className="border rounded-md p-2 w-full"
        required
      >
        <option value="">Select Service</option>
        <option value="Residential Cleaning">Residential Cleaning</option>
        <option value="Office/Commercial Cleaning">Office/Commercial Cleaning</option>
        <option value="Move-in/Move-out Cleaning">Move-in/Move-out Cleaning</option>
        <option value="Deep Cleaning">Deep Cleaning</option>
        <option value="Carpet/Window Cleaning">Carpet/Window Cleaning</option>
        <option value="Specialty Services">Specialty Services</option>
      </select>
      <textarea
        name="message"
        placeholder="Message"
        value={formData.message}
        onChange={handleChange}
        className="border rounded-md p-2 w-full"
        required
      />
      <button
        type="submit"
        className="bg-primary text-white px-4 py-2 rounded-md hover:bg-accent transition"
      >
        Submit
      </button>
    </form>
  );
};

export default ContactForm;
