const plans = [
  { name: "Basic", price: "$0", features: ["Essential tools", "1 Team", "Email support"] },
  { name: "Pro", price: "$19/mo", features: ["All Basic features", "Unlimited Teams", "Priority support"] },
  { name: "Enterprise", price: "Contact Us", features: ["Custom solutions", "Dedicated support", "Advanced security"] },
];

export default function Pricing() {
  return (
    <section className="py-16 px-6 text-center max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-12">Pricing</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {plans.map((plan, i) => (
          <div key={i} className="border rounded-xl p-6 shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
            <p className="text-2xl font-bold mb-4">{plan.price}</p>
            <ul className="text-gray-600 mb-6 space-y-2">
              {plan.features.map((f, idx) => <li key={idx}>✅ {f}</li>)}
            </ul>
            <button className="bg-pink-500 text-white px-6 py-3 rounded-lg hover:bg-pink-600 font-semibold hover:scale-105 transition">
              Choose Plan
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
