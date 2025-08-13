export default function Navbar() {
  return (
    <nav className="bg-primary text-white p-4 flex justify-between items-center shadow-lg">
      <div className="font-bold text-xl">Dmpolin Enterprises</div>
      <div className="space-x-6">
        <a href="/" className="hover:text-gold">Home</a>
        <a href="/about" className="hover:text-gold">About</a>
        <a href="/services" className="hover:text-gold">Services</a>
        <a href="/projects" className="hover:text-gold">Projects</a>
        <a href="/contact" className="hover:text-gold">Contact</a>
      </div>
    </nav>
  );
}