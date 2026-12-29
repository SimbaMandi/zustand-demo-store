import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { useNavigate } from "react-router";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      navigate("/");
    } catch {
      setError("Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-sm space-y-4 px-6 pt-24">
      <h1 className="text-center text-3xl font-semibold">Log in</h1>

      {error && <p className="text-center text-red-600">{error}</p>}

      <input type="email" name="email" value={formData.email}
        onChange={handleChange} placeholder="Email"
        className="w-full rounded border border-gray-300 px-3 py-2" />

      <input type="password" name="password" value={formData.password}
        onChange={handleChange} placeholder="Password"
        className="w-full rounded border border-gray-300 px-3 py-2" />

      <button type="submit" disabled={isSubmitting}
        className="w-full rounded bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:opacity-50">
        {isSubmitting ? "Logging in..." : "Log in"}
      </button>
    </form>
  );
}

export default Login;