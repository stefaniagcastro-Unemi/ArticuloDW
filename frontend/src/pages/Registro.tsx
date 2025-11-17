import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import '../styles/Registro.css';

interface Formulario {
  nombres: string;
  apellidos: string;
  correo: string;
  telefono: string;
  username: string;
  password: string;
}

interface FieldErrors {
  nombres?: string;
  apellidos?: string;
  correo?: string;
  telefono?: string;
  username?: string;
  password?: string;
}

const Registro = () => {
  const [form, setForm] = useState<Formulario>({
    nombres: "",
    apellidos: "",
    correo: "",
    telefono: "",
    username: "",
    password: ""
  });

  const [mensaje, setMensaje] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const navigate = useNavigate();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    
    if (errors[name as keyof FieldErrors]) {
      setErrors({ ...errors, [name]: undefined });
    }
  };

  const validateFields = (): boolean => {
    const newErrors: FieldErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10,15}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (!form.nombres.trim()) newErrors.nombres = "Nombres son requeridos";
    if (!form.apellidos.trim()) newErrors.apellidos = "Apellidos son requeridos";
    if (!emailRegex.test(form.correo)) newErrors.correo = "Correo electrónico inválido";
    if (!phoneRegex.test(form.telefono)) newErrors.telefono = "Teléfono debe tener 10-15 dígitos";
    if (form.username.length < 4) newErrors.username = "Username debe tener al menos 4 caracteres";
    if (!passwordRegex.test(form.password)) {
      newErrors.password = "La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula y un número";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setMensaje("");

    if (!validateFields()) {
      setMensaje("Por favor corrige los errores en el formulario");
      return;
    }

    setIsLoading(true);

    try {
      const res = await axios.post("http://localhost:4000/auth/registro", form);
      localStorage.setItem("token", res.data.token);
      setMensaje("Registro exitoso ✅");
      setTimeout(() => {
        navigate('/');
      }, 1500);
    } catch (err: any) {
      setMensaje(err.response?.data?.error || "Error en registro ❌");
    } finally {
      setIsLoading(false);
    }
  };

  const fieldConfig = [
    { name: "nombres", type: "text", placeholder: "Nombres" },
    { name: "apellidos", type: "text", placeholder: "Apellidos" },
    { name: "correo", type: "email", placeholder: "Correo electrónico" },
    { name: "telefono", type: "tel", placeholder: "Teléfono" },
    { name: "username", type: "text", placeholder: "Nombre de usuario" },
    { name: "password", type: "password", placeholder: "Contraseña" },
  ];

  return (
    <div className="registro-container">
      <div className="registro-card">
        <h2>Crear una cuenta</h2>
        <form onSubmit={handleSubmit} noValidate>
          {fieldConfig.map((field) => (
            <div className="form-group" key={field.name}>
              <label htmlFor={field.name}>{field.placeholder}</label>
              <input
                id={field.name}
                type={field.type}
                name={field.name}
                placeholder={field.placeholder}
                value={(form as any)[field.name]}
                onChange={handleChange}
                required
                className={errors[field.name as keyof FieldErrors] ? "error" : ""}
              />
              {errors[field.name as keyof FieldErrors] && (
                <span className="error-message">{errors[field.name as keyof FieldErrors]}</span>
              )}
            </div>
          ))}
          
          <button type="submit" disabled={isLoading}>
            {isLoading ? "Registrando..." : "Registrarse"}
          </button>
        </form>

        {mensaje && (
          <div className={`message ${mensaje.includes("✅") ? "success" : "error"}`}>
            {mensaje}
          </div>
        )}

        <div className="login-link">
          ¿Ya tienes una cuenta? <a href="/login">Inicia sesión</a>
        </div>
      </div>
    </div>
  );
};

export default Registro;