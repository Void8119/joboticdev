'use client';

export default function Hero() {
  return (
    <section className="bg-gray-50 dark:bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto text-center px-4">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white sm:text-5xl">Welcome to Jobotic AI</h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">Automate your workflows and boost productivity with AI-driven solutions.</p>
        <a href="#pricing" className="mt-6 inline-block bg-primary-700 text-white px-6 py-3 rounded-lg hover:bg-primary-800">Get Started</a>
      </div>
    </section>
  );
}
