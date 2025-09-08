import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    axios
      .get(
        "https://68b826bcb715405043274639.mockapi.io/api/properties/PropertyListing"
      )
      .then((res) => setProperties(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="font-sans text-gray-900">
      {/* Navbar */}
      <header className="bg-white shadow sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-blue-900">PropBot</h1>
          <nav className="hidden md:flex space-x-8 font-medium">
            <a href="#featured" className="hover:text-blue-900">Featured</a>
            <a href="#sale" className="hover:text-blue-900">For Sale</a>
            <a href="#rent" className="hover:text-blue-900">Rentals</a>
            <a href="#contact" className="hover:text-blue-900">Contact</a>
          </nav>
          <button className="px-5 py-2 bg-blue-900 text-white rounded-lg font-medium hover:bg-blue-800 transition">
            Get Started
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="relative h-[600px] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: "url('https://picsum.photos/1600/600?random=2')",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center text-white max-w-3xl px-4">
          <h2 className="text-5xl font-bold leading-snug">
            Find Your Dream Home In One Click!
          </h2>
          <p className="mt-4 text-lg">
            Explore the best properties available for sale and rent
          </p>
          <div className="mt-8 bg-white rounded-xl shadow p-6 flex flex-wrap gap-4 justify-between">
            <input
              type="text"
              placeholder="Location"
              className="border p-3 rounded-lg flex-1 min-w-[200px]"
            />
            <input
              type="text"
              placeholder="Property Type"
              className="border p-3 rounded-lg flex-1 min-w-[200px]"
            />
            <button className="px-6 py-3 bg-blue-900 text-white font-semibold rounded-lg hover:bg-blue-800 transition">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-8 max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {["Trusted Agency", "Verified Properties", "Easy Process", "Best Locations"].map((item, i) => (
          <div
            key={i}
            className="p-6 border rounded-2xl shadow hover:shadow-lg transition"
          >
            <div className="w-12 h-12 bg-blue-900 mx-auto mb-4 rounded-full" />
            <h3 className="font-semibold">{item}</h3>
          </div>
        ))}
      </section>

      {/* Featured Properties */}
      <section id="featured" className="px-8 py-20 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Featured Properties</h2>
          <button className="text-blue-900 font-medium hover:underline">View All</button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.slice(0, 3).map((p) => (
            <div
              key={p.id}
              className="border rounded-2xl shadow hover:shadow-xl transition overflow-hidden"
            >
              <img src={p.image} alt={p.name} className="w-full h-56 object-cover" />
              <div className="p-4">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="text-sm text-gray-600">{p.city}, {p.state}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Properties for Sale */}
      <section id="sale" className="px-8 py-20 bg-gray-50 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Best Properties Available For Sale</h2>
          <button className="text-blue-900 font-medium hover:underline">View All</button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {properties.slice(3, 7).map((p) => (
            <div
              key={p.id}
              className="border rounded-2xl shadow hover:shadow-xl transition overflow-hidden"
            >
              <img src={p.image} alt={p.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="text-sm text-gray-600">{p.city}, {p.state}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Rental Homes */}
      <section id="rent" className="px-8 py-20 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Find The Perfect Rental Home</h2>
          <button className="text-blue-900 font-medium hover:underline">View All</button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {properties.slice(7, 11).map((p) => (
            <div
              key={p.id}
              className="border rounded-2xl shadow hover:shadow-xl transition overflow-hidden"
            >
              <img src={p.image} alt={p.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="text-sm text-gray-600">{p.city}, {p.state}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-900 text-white py-20 px-8 text-center">
        <h2 className="text-4xl font-bold">Start Your Journey Today!</h2>
        <p className="mt-3 text-base">Contact us and let’s find the best property for you.</p>
        <button className="mt-8 px-8 py-3 bg-white text-blue-900 font-semibold rounded-lg hover:bg-gray-100 transition">
          Get Started
        </button>
      </section>

      {/* Newsletter */}
      <section id="contact" className="bg-gray-100 py-20 text-center px-6">
        <h2 className="text-2xl font-semibold">Get in Touch with Us</h2>
        <p className="text-sm mt-2">
          Subscribe now for exclusive property insights and deals!
        </p>
        <div className="mt-6 flex justify-center">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-2 rounded-l-lg w-72 border text-black"
          />
          <button className="bg-blue-900 text-white px-6 py-2 rounded-r-lg font-semibold hover:bg-blue-800 transition">
            Submit
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 text-center py-6 mt-8 border-t">
        <p className="text-sm text-gray-600">©2025 PropBot. All rights reserved.</p>
      </footer>
    </div>
  );
}
