import React from 'react';

function Banner() {
  return (
    <div className="container mx-auto px-4">
      <main className="container">
        <section>
          <hgroup>
            <h1 className="text-4xl font-bold mb-4">Welcome to Commune</h1>
            <h3 className="text-2xl font-normal mb-2">Your one-stop platform for student collaboration and resource sharing</h3>
          </hgroup>
          <p className="text-base leading-relaxed mb-4">Join thousands of students sharing knowledge, exchanging books, and collaborating on projects. Be part of a smarter, sustainable academic ecosystem.</p>
          <a href="#signup"
            role="button"
            className="inline-block bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
            aria-label="Sign Up">Sign Up</a>
          <a href="#login"
            role="button"
            className="inline-block bg-gray-300 text-gray-800 py-2 px-4 rounded ml-2 hover:bg-gray-400"
            aria-label="Login">Login</a>
        </section>

        <section id="features">
          <h2 className="text-3xl font-semibold mb-3">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <article className="p-4 bg-gray-100 border border-gray-300 rounded-lg mb-4">
              <h3 className="text-2xl font-normal mb-2">Book/Note Exchange</h3>
              <p className="text-base leading-relaxed mb-4">Share and request study materials with ease.</p>
            </article>
            <article className="p-4 bg-gray-100 border border-gray-300 rounded-lg mb-4">
              <h3 className="text-2xl font-normal mb-2">Project Collaboration</h3>
              <p className="text-base leading-relaxed mb-4">Find peers for academic and personal projects.</p>
            </article>
            <article className="p-4 bg-gray-100 border border-gray-300 rounded-lg mb-4">
              <h3 className="text-2xl font-normal mb-2">Study Groups</h3>
              <p className="text-base leading-relaxed mb-4">Join or create groups to study and tutor together.</p>
            </article>
            <article className="p-4 bg-gray-100 border border-gray-300 rounded-lg mb-4">
              <h3 className="text-2xl font-normal mb-2">Job Opportunities</h3>
              <p className="text-base leading-relaxed mb-4">Discover internships, freelance gigs, and student jobs.</p>
            </article>
          </div>
        </section>

