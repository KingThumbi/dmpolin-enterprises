import { branches, Branch } from "@/data/branchesData";

export default function BranchesPage() {
  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-6">Our Branches</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {branches.map((branch: Branch) => (
          <div
            key={branch.id}
            className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow"
          >
            <h2 className="text-xl font-semibold">{branch.name}</h2>
            <p className="text-gray-600">{branch.location}</p>
            {branch.description && (
              <p className="mt-2 text-sm text-gray-500">{branch.description}</p>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
