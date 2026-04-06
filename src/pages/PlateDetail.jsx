import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/axios";

export default function PlateDetail() {
  const { id } = useParams();

  const [plate, setPlate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPlate() {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/plates/${id}`);
        setPlate(response.data);
      } catch (err) {
        setError("Erreur lors du chargement du plat");
      } finally {
        setLoading(false);
      }
    }

    fetchPlate();
  }, [id]);

  if (loading) {
    return <p>Chargement du détail...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!plate) {
    return <p>Plat introuvable</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-[32px] shadow-xl border border-gray-100 p-8 md:p-10">
          <span className="inline-block bg-gray-100 text-gray-700 text-sm px-4 py-2 rounded-full mb-5">
            Détail du plat
          </span>

          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            {plate.name}
          </h1>

          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            {plate.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-8">
            <div className="bg-black text-white px-5 py-3 rounded-2xl text-lg font-bold">
              {plate.price} MAD
            </div>

            <div
              className={`px-4 py-2 rounded-full text-sm font-semibold ${
                plate.is_available
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {plate.is_available ? "Disponible" : "Non disponible"}
            </div>
          </div>

          <Link
            to="/plates"
            className="inline-block bg-gray-900 text-white px-6 py-3 rounded-xl hover:bg-black transition"
          >
            Retour à la liste
          </Link>
        </div>
      </div>
    </div>
  );
}



