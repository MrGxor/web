import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import supabase from "../supabaseClient";

export default function OAuthCallback() {
  const navigate = useNavigate();

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // Ambil kode auth dari URL dan tukar menjadi session
        const { data, error } = await supabase.auth.exchangeCodeForSession(location.href);

        if (error) throw error;
        if (!data.session) throw new Error("Session tidak ditemukan");

        const user = data.session.user;

        // Kirim user ke backend
        const res = await fetch("http://localhost:4000/auth/oauth", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            googleId: user.id,
            email: user.email,
          }),
        });

        const result = await res.json();

        if (result.needUsername) {
          localStorage.setItem("oauthUser", JSON.stringify(result.user));
          navigate("/complete-profile");
        } else if (result.token) {
          localStorage.setItem("token", result.token);
          navigate("/");
        } else {
          console.error("OAuth login gagal:", result);
        }

      } catch (err) {
        console.error("Error OAuth callback:", err.message);
      }
    };

    handleCallback();
  }, [navigate]);

  return <div>Processing OAuth...</div>;
}
