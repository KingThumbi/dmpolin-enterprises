// src/components/BranchInfo.tsx
interface BranchInfoProps {
  name: string;
  description?: string;
  phoneNumbers: string[];
  email?: string;
  website: string;
  themeColor?: string; // optional color override
}

export default function BranchInfo({
  name,
  description,
  phoneNumbers,
  email,
  website,
  themeColor = "blue",
}: BranchInfoProps) {
  // Map allowed theme colors to Tailwind classes
  const colorMap: Record<string, string> = {
    blue: "text-blue-800",
    red: "text-red-800",
    green: "text-green-800",
    yellow: "text-yellow-800",
    purple: "text-purple-800",
    pink: "text-pink-800",
  };

  // Remove protocol for display, add https:// for href
  const formattedWebsite = website.replace(/^https?:\/\//, "");

  return (
    <section className="container mx-auto px-6 py-12">
      <h1 className={`text-4xl font-bold mb-4 ${colorMap[themeColor] || colorMap.blue}`}>
        {name}
      </h1>

      {description && <p className="mb-6 text-lg">{description}</p>}

      <div className="bg-gray-100 p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>

        {phoneNumbers.length > 0 && (
          <div className="mb-4">
            <h3 className="font-bold">Phone</h3>
            {phoneNumbers.map((number, idx) => (
              <p key={idx}>
                <a
                  href={`tel:${number.replace(/\s+/g, "")}`}
                  className="text-blue-600 hover:underline"
                >
                  {number}
                </a>
              </p>
            ))}
          </div>
        )}

        {email && (
          <div className="mb-4">
            <h3 className="font-bold">Email</h3>
            <p>
              <a
                href={`mailto:${email}`}
                className="text-blue-600 hover:underline"
              >
                {email}
              </a>
            </p>
          </div>
        )}

        <div>
          <h3 className="font-bold">Website</h3>
          <p>
            <a
              href={`https://${formattedWebsite}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline break-words"
            >
              {formattedWebsite}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
