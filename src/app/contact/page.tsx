export default function ContactPage() {
  return (
    <section className="container mx-auto px-6 py-12">
      <h2 className="text-4xl font-bold text-blue-900 mb-6">Get in Touch</h2>
      <p className="text-lg mb-4 text-gray-700">We’d love to hear from you. Whether you have a question, feedback, or a business inquiry, our team is ready to help.</p>
      <div className="space-y-2">
        <p className="text-gray-800 font-semibold">Email: <a href="mailto:info@dmpolin.com" className="text-blue-700 hover:underline">info@dmpolin.com</a></p>
        <p className="text-gray-800 font-semibold">Phone: <a href="tel:+254700912362" className="text-blue-700 hover:underline">+254 700 912 362</a></p>
      </div>
      <form className="mt-8 space-y-4 max-w-lg">
        <input type="text" placeholder="Your Name" className="w-full border border-gray-300 p-3 rounded-lg" />
        <input type="email" placeholder="Your Email" className="w-full border border-gray-300 p-3 rounded-lg" />
        <textarea placeholder="Your Message" rows="5" className="w-full border border-gray-300 p-3 rounded-lg"></textarea>
        <button type="submit" className="bg-yellow-400 text-blue-900 font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-yellow-300">
          Send Message
        </button>
      </form>
    </section>
  );
}
