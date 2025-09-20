"use client";

import React from "react";

const HomePage = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="bg-black text-white py-4 shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6">
          <h1 className="text-2xl font-bold text-blue-500">Apple iPhone Store</h1>
          <nav>
            <ul className="flex gap-6">
              <li className="hover:text-gray-400 cursor-pointer">Home</li>
              <li className="hover:text-gray-400 cursor-pointer">Products</li>
              <li className="hover:text-gray-400 cursor-pointer">Contact</li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Welcome to Apple iPhone Online Store
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Explore the latest iPhones with cutting-edge technology and stunning design.
          </p>
          <button className="bg-black text-white px-6 py-3 rounded-lg shadow-md hover:bg-gray-800">
            Shop Now
          </button>
        </div>
      </section>

      {/* Products Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
          Featured iPhones
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: "iPhone 15 Pro Max", price: "$1199", img: "/ip.jpg" },
            { name: "iPhone 15 Plus", price: "$999", img: "/pl.jpg" },
            { name: "iPhone SE (3rd Gen)", price: "$429", img: "/se.png" },
          ].map((product, index) => (
            <div
              key={index}
              className="bg-white shadow-lg rounded-lg overflow-hidden hover:scale-105 transform transition duration-300"
            >
              <img
                src={product.img}
                alt={product.name}
                className="w-full h-60 object-cover"
              />
              <div className="p-4 text-center">
                <h4 className="text-lg font-semibold">{product.name}</h4>
                <p className="text-gray-600">{product.price}</p>
                <button className="mt-4 bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800">
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-6 text-center">
        <p>&copy; {new Date().getFullYear()} Apple iPhone Store. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default HomePage;
