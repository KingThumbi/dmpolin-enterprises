export default function Services() {
  const services = [
    { title: 'Dimples Pharmacy', description: 'Accessible healthcare through our three pharmacy branches.' },
    { title: 'Dmpolin Connect', description: 'Reliable ISP, software, and website solutions.' },
    { title: 'Rizara Meats', description: 'Halal meat export to GCC countries and local supermarket.' },
    { title: 'Judes Collection', description: 'Creative clothing design and retail.' },
    { title: 'Cyprus Safaris', description: 'Luxury and mid-tier tourism experiences.' },
    { title: 'Hapa Kule Tours', description: 'Affordable tours for youth and the general public.' }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Our Businesses</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-700">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}