import { Link } from "react-router-dom";

const Home = () => {
  return (
    <section className="bg-gradient-to-r from-primary to-accent text-white py-20">
      <div className="container mx-auto text-center space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold">
          Reliable Cleaning Services in UAE
        </h1>
        <p className="text-lg md:text-xl">
          Professional Residential & Commercial Cleaning Solutions
        </p>
        <Link to="/booking">
          <button className="bg-white text-primary font-bold px-6 py-3 rounded-md hover:bg-gray-100 transition">
            Get a Free Quote
          </button>
        </Link>
      </div>
    </section>
  );
};

export default Home;
