
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";      
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

interface LoginForm {
  correo: string;
  password: string;
}

const Login = () => {

  const { setLogeado } = useAuth();

  const [form, setForm] = useState<LoginForm>({ correo: "", password: "" });
  const [mensaje, setMensaje] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMensaje("");
    setIsLoading(true);

    try {
      const { data } = await axios.post("http://localhost:4000/auth/login", form);
      localStorage.setItem("token", data.token);
      setMensaje("✅ Login exitoso ");
      setLogeado(true);

      setTimeout(() => navigate("/"), 1500);
    } catch (err: unknown) {
      const msg =
        axios.isAxiosError(err) && err.response?.data?.error
          ? err.response.data.error
          : "Error en login ";
      setMensaje(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Iniciar sesión</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="correo">Correo electrónico</label>
            <input
              type="email"
              id="correo"
              name="correo"
              placeholder="tu@correo.com"
              value={form.correo}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" disabled={isLoading}>
            {isLoading ? "Cargando..." : "Ingresar"}
          </button>
        </form>
        {mensaje && (
          <div className={`message ${mensaje.includes("✅") ? "success" : "error"}`}>
            {mensaje}
          </div>
        )}
        <div className="login-footer">
          <p>¿No tienes una cuenta? <a href="/registro">Regístrate</a></p>
        </div>
      </div>
    </div>
  );
};

export default Login;