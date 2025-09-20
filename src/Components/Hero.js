export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-black via-pink-300 to-black text-white py-20 px-6 text-center h-screen flex items-center justify-center">
        <div>
                  <h1 className="text-4xl md:text-6xl font-bold mb-6">
        Boost Productivity with <span className="text-gray-500">TechX</span>
      </h1>
      <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
        A fictional SaaS tool designed to simplify workflows, save time, and increase collaboration.
      </p>
      <button className="bg-pink-500 text-white px-6 py-3 rounded-lg hover:bg-pink-600 font-semibold hover:scale-105 transition">
        Get Started Free
      </button>
        </div>

    </section>
  );
}
