// src/views/UnitConverter.tsx

import React, { useState } from "react";

const UnitConverter: React.FC = () => {
  const [celsius, setCelsius] = useState<number | "">("");
  const [fahrenheit, setFahrenheit] = useState<number | "">("");

  const convertToFahrenheit = () => {
    if (typeof celsius === "number") {
      const result = celsius * 1.8 + 32;
      setFahrenheit(parseFloat(result.toFixed(2))); // redondea a 2 decimales
    }
  };

  return (
    <div className="p-8 bg-white min-h-screen text-slate-800">
      <h1 className="text-3xl font-bold mb-6">Conversor de Unidades</h1>

      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center mb-6">
        <div>
          <label className="block mb-1 text-lg">Celsius (°C):</label>
          <input
            type="number"
            value={celsius}
            onChange={(e) => setCelsius(e.target.value === "" ? "" : parseFloat(e.target.value))}
            className="border border-slate-300 rounded px-4 py-2 text-lg w-60"
            placeholder="Ingresa °C"
          />
        </div>

        <button
          onClick={convertToFahrenheit}
          className="bg-blue-600 text-white px-6 py-2 rounded mt-4 md:mt-6 hover:bg-blue-700 text-lg"
        >
          Convertir
        </button>

        <div>
          <label className="block mb-1 text-lg">Fahrenheit (°F):</label>
          <input
            type="text"
            value={fahrenheit}
            readOnly
            className="border border-slate-300 rounded px-4 py-2 text-lg w-60 bg-gray-100"
            placeholder="Resultado"
          />
        </div>
      </div>
    </div>
  );
};

export default UnitConverter;
