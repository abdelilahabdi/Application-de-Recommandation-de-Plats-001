import { useEffect, useState } from "react";
import api from "../api/axios";
import PlateCard from "../components/PlateCard";

export default function Plates() {
  const [plates, setPlates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function fetchPlates() {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/plates");
        setPlates(response.data);
      } catch (err) {
        setError("Erreur lors du chargement des plats");
      } finally {
        setLoading(false);
      }
    }

    fetchPlates();
  }, []);

  const filteredPlates = plates.filter((plate) =>
    plate.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <p>Chargement des plats...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-3">
            Liste des plats
          </h1>
          <p className="text-gray-600 text-lg">
            Données chargées depuis l’API Laravel
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-8">
          <input
            type="text"
            placeholder="Chercher un plat..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        {filteredPlates.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-gray-100">
            <p className="text-red-500 text-lg font-semibold">
              Aucun plat trouvé
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredPlates.map((plate) => (
              <PlateCard
                key={plate.id}
                id={plate.id}
                name={plate.name}
                description={plate.description}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}