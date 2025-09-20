export default function Testimonials() {
  return (
    <section className="bg-gray-100 py-16 px-6 text-center">
      <h2 className="text-3xl font-bold mb-12">What Our Users Say</h2>
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <p className="italic">"TechX has transformed how our team collaborates daily."</p>
          <h4 className="font-semibold mt-4">- Sarah, Project Manager</h4>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md">
          <p className="italic">"I save at least 10 hours a week thanks to automation features!"</p>
          <h4 className="font-semibold mt-4">- Ahmed, Developer</h4>
        </div>
      </div>
    </section>
  );
}
