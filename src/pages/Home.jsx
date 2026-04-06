import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block bg-black text-white text-sm px-4 py-2 rounded-full mb-6">
              Application de recommandation de plats
            </span>

            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              Trouvez vos <span className="text-gray-500">plats préférés</span> plus facilement
            </h1>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Une interface simple, moderne et rapide pour découvrir les plats,
              consulter leurs détails et naviguer facilement dans l’application.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate("/plates")}
                className="bg-black text-white px-6 py-3 rounded-2xl hover:bg-gray-800 transition"
              >
                Voir les plats
              </button>

              <button
                onClick={() => navigate("/register")}
                className="bg-white border border-gray-300 text-gray-800 px-6 py-3 rounded-2xl hover:bg-gray-50 transition"
              >
                Créer un compte
              </button>
            </div>
          </div>

          <div className="bg-white rounded-[32px] shadow-xl border border-gray-100 p-8">
            <div className="space-y-4">
              <div className="bg-gray-100 rounded-2xl p-5">
                <h3 className="font-bold text-xl mb-2">Tajine</h3>
                <p className="text-gray-600">Un classique marocain savoureux et authentique.</p>
              </div>

              <div className="bg-black text-white rounded-2xl p-5">
                <h3 className="font-bold text-xl mb-2">Pastilla</h3>
                <p className="text-gray-200">Une spécialité raffinée, croustillante et généreuse.</p>
              </div>

              <div className="bg-gray-100 rounded-2xl p-5">
                <h3 className="font-bold text-xl mb-2">Couscous</h3>
                <p className="text-gray-600">Un plat convivial parfait pour partager.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}