import React from 'react'

function Hero() {
  return (
    <section className="bg-white lg:grid lg:h-screen lg:place-content-center">
      <div className="mx-auto w-screen max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-prose text-center">
          <h1 className="text-4xl font-bold text-primary sm:text-5xl">
            Ai Course Generator
            <strong className="sm:block text-black font-bold"> Custom Learning Paths, Powered by AI</strong>
            
          </h1>

          <p className="mt-4 sm:text-xl text-gray-700 leading-relaxed">
           Unlock personalized education with AI-driven course creation. Tailor your learning journey to fit your unique goals and pace.
          </p>

          <div className="mt-4 flex justify-center gap-4 sm:mt-6">
            <a
              className="inline-block rounded border border-indigo-600 bg-indigo-600 px-5 py-3 font-medium text-white shadow-sm transition-colors hover:bg-indigo-700"
              href="#"
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
