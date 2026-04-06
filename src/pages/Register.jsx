export default function Register() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="w-full max-w-lg bg-white rounded-[28px] shadow-xl border border-gray-100 p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Inscription</h1>
        <p className="text-gray-600 mb-8">Créez votre compte facilement.</p>

        <form className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nom
            </label>
            <input
              type="text"
              placeholder="Votre nom"
              className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="exemple@email.com"
              className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mot de passe
            </label>
            <input
              type="password"
              placeholder="********"
              className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <button
            type="button"
            className="w-full bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition font-semibold"
          >
            Créer un compte
          </button>
        </form>
      </div>
    </div>
  );
}