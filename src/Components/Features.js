const features = [
  { title: "Seamless Collaboration", desc: "Work together in real-time with your team.", icon: "🤝" },
  { title: "Smart Automation", desc: "Automate routine tasks and save hours daily.", icon: "⚡" },
  { title: "Secure & Reliable", desc: "Your data is encrypted and always safe.", icon: "🔒" },
];

export default function Features() {
  return (
    <section className="py-16 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-12">Features</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <div key={i} className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-xl transition">
            <div className="text-4xl mb-4">{f.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
            <p className="text-gray-600">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
