import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-orange-100 px-6 md:px-20 py-16">
      {/* Title */}
      <h1 className="text-5xl font-extrabold text-orange-600 mb-8 text-center">
        Contact Us
      </h1>

      {/* Subtitle */}
      <p className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto text-center mb-12">
        Have questions, feedback, or suggestions? We’d love to hear from you!  
        Fill out the form below and our team will get back to you as soon as possible.
      </p>

      {/* Contact Form */}
      <form className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-8 md:p-12">
        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-2">Your Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-2">Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 font-medium mb-2">Message</label>
          <textarea
            rows="5"
            placeholder="Write your message here..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-orange-500 text-white font-semibold text-lg rounded-lg shadow-md hover:bg-orange-600 transition transform hover:scale-105"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
