export default function ContactForm() {
  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-6">Get in Touch</h2>
        <form className="bg-white p-8 rounded-lg shadow-md space-y-4">
          <input type="text" placeholder="Your Name" className="w-full border border-gray-300 p-3 rounded" />
          <input type="email" placeholder="Your Email" className="w-full border border-gray-300 p-3 rounded" />
          <textarea placeholder="Your Message" rows={5} className="w-full border border-gray-300 p-3 rounded"></textarea>
          <button type="submit" className="bg-primary text-white px-6 py-3 rounded hover:bg-gold hover:text-primary transition-colors">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}