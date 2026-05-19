'use client'
import React, { useState } from 'react'
import axios from 'axios'

const HomePage = () => {

  return (
    <main className="relative h-screen w-full">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/bharatanatyam.jpg')",
          
        }}
      />

      {/* Red Overlay */}
      <div className="absolute inset-0 bg-red-900/70"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">

        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          Bharatanatyam
        </h1>

        <p className="italic text-xl mb-6 text-yellow-200">
          The Eternal Dance
        </p>

        <p className="max-w-2xl text-lg leading-relaxed mb-10">
          Experience the sacred art of Bharatanatyam, where every movement
          tells a story, every gesture expresses devotion, and every step
          connects you to centuries of cultural heritage. Join us in
          preserving this divine dance tradition.
        </p>

        {/* Buttons */}
        <div className="flex gap-6 flex-wrap justify-center">

          <button className="bg-yellow-400 text-black px-8 py-3 rounded-full font-semibold hover:bg-yellow-300 transition">
            Register for Class →
          </button>

          <button className="border border-yellow-300 px-8 py-3 rounded-full hover:bg-yellow-300 hover:text-black transition">
            Learn More
          </button>

        </div>
      </div>
    </main>
  );
}


export default HomePage;



