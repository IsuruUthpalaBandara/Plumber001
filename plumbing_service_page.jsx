import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function PlumbingServicePage() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      {/* Header */}
      <header className="bg-blue-600 text-white py-6 px-4 text-center">
        <h1 className="text-3xl font-bold">Local Plumbing Services</h1>
        <p className="text-sm">Reliable & Affordable Plumbing Solutions</p>
      </header>

      {/* About Us */}
      <section className="py-10 px-4 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">About Us</h2>
        <p className="text-base leading-relaxed">
          We are a team of experienced and licensed plumbers dedicated to providing high-quality plumbing services in your neighborhood. With years of expertise, we pride ourselves on quick response, honest pricing, and reliable solutions.
        </p>
      </section>

      {/* Services */}
      <section className="py-10 px-4 bg-white max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Our Services</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            "Leak Repair",
            "Bathroom Plumbing",
            "Kitchen Plumbing",
            "Drain Cleaning",
            "Water Heater Installation",
            "Pipe Replacement",
          ].map((service, index) => (
            <Card key={index} className="shadow-md">
              <CardContent className="p-4 font-medium text-blue-700">
                {service}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="py-10 px-4 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Project Gallery</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="bg-gray-300 h-40 rounded-xl shadow-inner"
            >
              <p className="text-center pt-16 text-gray-500">Image {i + 1}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Us */}
      <section className="py-10 px-4 bg-white max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
        <form className="grid gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="p-2 rounded border"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-2 rounded border"
          />
          <textarea
            rows="4"
            placeholder="Your Message"
            className="p-2 rounded border"
          />
          <Button type="submit" className="w-full">Send Message</Button>
        </form>
      </section>

      {/* Footer */}
      <footer className="text-center text-sm py-4 bg-blue-600 text-white mt-8">
        &copy; {new Date().getFullYear()} Local Plumbing Services. All rights reserved.
      </footer>
    </div>
  );
}
