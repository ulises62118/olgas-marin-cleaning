
export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-800">

      {/* HERO SECTION */}
      <section className="bg-blue-600 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Olga’s Marin Cleaning Co
        </h1>
        <p className="text-xl mb-6">
          Professional House Cleaning in San Rafael & Marin County
        </p>
        <a
          href="tel:4155774647"
          className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold shadow-md hover:bg-gray-100 transition"
        >
          Call or Text (415) 577-4647
        </a>
      </section>

      {/* SERVICES */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">
          Our Cleaning Services
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="p-6 border rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold mb-2">Standard Cleaning</h3>
            <p>
              Routine cleaning to keep your home fresh, organized, and spotless.
            </p>
          </div>

          <div className="p-6 border rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold mb-2">Deep Cleaning</h3>
            <p>
              Detailed top-to-bottom cleaning for kitchens, bathrooms, and hard-to-reach areas.
            </p>
          </div>

          <div className="p-6 border rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold mb-2">Move-In / Move-Out</h3>
            <p>
              Thorough cleaning to prepare homes for new owners or tenants.
            </p>
          </div>

          <div className="p-6 border rounded-xl shadow-sm">
            <h3 className="text-xl font-semibold mb-2">Airbnb Turnovers</h3>
            <p>
              Fast, reliable rental cleaning to keep your guests impressed.
            </p>
          </div>

          <div className="p-6 border rounded-xl shadow-sm md:col-span-2">
            <h3 className="text-xl font-semibold mb-2">Office Cleaning</h3>
            <p>
              Professional cleaning services for offices and small businesses in Marin County.
            </p>
          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section className="bg-gray-100 py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Trusted Local Cleaning Professionals
        </h2>
        <p className="max-w-3xl mx-auto text-lg">
          Olga’s Marin Cleaning Co proudly serves San Rafael and the Marin County area.
          We are committed to reliability, attention to detail, and making your home
          feel fresh and stress-free. Whether you need regular maintenance or a deep clean,
          we’re here to help.
        </p>
      </section>

      {/* CONTACT */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Book Your Cleaning Today
        </h2>
        <p className="mb-6 text-lg">
          Call or text us to schedule your cleaning or ask any questions.
        </p>
        <a
          href="tel:4155774647"
          className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold shadow-md hover:bg-blue-700 transition"
        >
          (415) 577-4647
        </a>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white text-center py-6">
        <p>© {new Date().getFullYear()} Olga’s Marin Cleaning Co</p>
        <p>San Rafael • Marin County, CA</p>
      </footer>

    </main>
  );
}