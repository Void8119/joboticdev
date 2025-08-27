const plans = [
  { name: "Starter", price: "49€/Monat", features: ["1 KI-Agent", "Basic Support"] },
  { name: "Business", price: "149€/Monat", features: ["5 KI-Agenten", "Premium Support"] },
  { name: "Enterprise", price: "Auf Anfrage", features: ["Unbegrenzte Agenten", "24/7 Betreuung"] },
];

export default function Pricing() {
  return (
    <section className="py-24 bg-white" id="preise">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-12">Preise & Pakete</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div key={plan.name} className="p-6 border rounded-2xl shadow-md">
              <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
              <p className="text-3xl font-semibold mb-6">{plan.price}</p>
              <ul className="space-y-2 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="text-gray-600">✔ {f}</li>
                ))}
              </ul>
              <a href="#kontakt" className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700">
                Jetzt starten
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
