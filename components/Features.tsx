'use client';

export default function Features() {
  return (
    <section className="py-20 max-w-6xl mx-auto px-6">
      <h2 className="text-3xl font-bold text-center mb-12">Unsere Features</h2>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded shadow hover:shadow-lg transition">
          <h3 className="font-bold mb-2">KI-gestützte Analysen</h3>
          <p>Automatisierte Datenanalyse und intelligente Reports.</p>
        </div>
        <div className="bg-white p-6 rounded shadow hover:shadow-lg transition">
          <h3 className="font-bold mb-2">Voice Agenten</h3>
          <p>Interaktive KI Voice Agents für Kundenkommunikation.</p>
        </div>
        <div className="bg-white p-6 rounded shadow hover:shadow-lg transition">
          <h3 className="font-bold mb-2">Training & Support</h3>
          <p>Individuelles KI-Training für Ihre Mitarbeiter.</p>
        </div>
      </div>
    </section>
    
  );

}
