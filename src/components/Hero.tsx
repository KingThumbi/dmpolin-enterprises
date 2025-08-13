export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-blue-900 to-blue-600 text-white py-20">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Empowering Communities, Inspiring Growth…
          <span className="block text-yellow-300">Beyond the Horizon</span>
        </h1>
        <p className="max-w-3xl mx-auto text-lg mb-8">
          We are a diverse group of businesses committed to innovation, quality,
          and creating meaningful impact across healthcare, IT, retail, tourism, and more.
        </p>
        <a
          href="/branches"
          className="inline-block bg-yellow-400 text-blue-900 font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-yellow-300 transition-colors"
        >
          Explore Our Businesses
        </a>
      </div>
    </section>
  );
}
