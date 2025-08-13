"use client";

import { businesses } from "@/data/businessData";

interface Props {
  businessKey: string;
}

export default function BusinessPage({ businessKey }: Props) {
  const business = businesses[businessKey];

  if (!business) {
    return <div>Business not found.</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">{business.name}</h1>
      <p className="italic">{business.tagline}</p>
      <p className="mt-4">{business.description}</p>

      <h2 className="mt-6 text-xl font-semibold">Services</h2>
      <ul className="list-disc list-inside">
        {business.services.map((service, idx) => (
          <li key={idx}>{service}</li>
        ))}
      </ul>

      <h2 className="mt-6 text-xl font-semibold">Contact</h2>
      <p>Phone: {business.contact.phone}</p>
      <p>Email: {business.contact.email}</p>
      <p>Address: {business.contact.address}</p>
    </div>
  );
}
