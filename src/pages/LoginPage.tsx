import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUserProfile } from "../services/PortfolioService"; // ✅ mock kullanıcıyı çekeceğiz

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Şu an mock modda olduğumuz için direkt user.json'dan çekiyoruz
      const user = await getUserProfile();

      // Sahte basit bir kontrol (örnek e-posta)
      if (email === user.email && password === "123456") {
        localStorage.setItem("token", "mock-token-123");
        localStorage.setItem("user", JSON.stringify(user));
        navigate("/dashboard");
      } else {
        setError("Email veya şifre hatalı!");
      }
    } catch (err) {
      console.error("❌ Login hatası:", err);
      setError("Bir hata oluştu. Lütfen tekrar dene.");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-b from-gray-900 to-black">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-96 border border-gray-700">
        <h1 className="text-3xl font-bold text-white mb-6 text-center">
          Admin Login
        </h1>

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2 rounded-lg transition"
          >
            Giriş Yap
          </button>
        </form>

        <p className="text-gray-400 text-xs text-center mt-4">
          Demo login:{" "}
          <strong>{`email: ${"emre@example.com"} / şifre: 123456`}</strong>
        </p>
      </div>
    </div>
  );
}
