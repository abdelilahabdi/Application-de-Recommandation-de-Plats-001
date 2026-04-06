import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-[32px] shadow-xl border border-gray-100 p-8">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Profil</h1>
          <p className="text-gray-600 mb-8">
            Informations de l’utilisateur connecté.
          </p>

          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-4">Informations</h2>
            <p className="text-gray-700 mb-2">
              <strong>Nom :</strong> {user?.name}
            </p>
            <p className="text-gray-700">
              <strong>Email :</strong> {user?.email}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}