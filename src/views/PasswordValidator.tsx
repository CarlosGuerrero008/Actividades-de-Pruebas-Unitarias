// src/views/PasswordValidator.tsx

import React, { useState } from "react";

const PasswordValidator: React.FC = () => {
  const [password, setPassword] = useState("");

  const requirements = [
    {
      label: "Al menos 8 caracteres",
      valid: password.length >= 8,
    },
    {
      label: "Contiene un número",
      valid: /\d/.test(password),
    },
    {
      label: "Contiene una letra mayúscula",
      valid: /[A-Z]/.test(password),
    },
  ];

  const isPasswordValid = requirements.every((req) => req.valid);

  return (
    <div className="p-8 bg-white min-h-screen text-slate-800">
      <h1 className="text-3xl font-bold mb-6">Validador de Contraseñas</h1>

      <div className="mb-6">
        <label htmlFor="password-input" className="block mb-2 text-lg">
          Contraseña:
        </label>
        <input
          id="password-input"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border border-slate-300 rounded px-4 py-2 text-lg w-full max-w-md"
          placeholder="Escribe tu contraseña"
        />
      </div>

      <ul className="mb-6 space-y-2 text-lg">
        {requirements.map((req, index) => (
          <li
            key={index}
            className={`flex items-center gap-2 ${
              req.valid ? "text-green-600" : "text-red-600"
            }`}
          >
            {req.valid ? "✅" : "❌"} {req.label}
          </li>
        ))}
      </ul>

      {isPasswordValid && (
        <p className="text-green-700 font-semibold text-xl">✅ Contraseña válida</p>
      )}
    </div>
  );
};

export default PasswordValidator;
