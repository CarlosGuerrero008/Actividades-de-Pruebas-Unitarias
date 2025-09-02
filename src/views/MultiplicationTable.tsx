// src/views/MultiplicationTable.tsx

import React, { useState } from "react";

const MultiplicationTable: React.FC = () => {
  const [number, setNumber] = useState<number | "">("");
  const [table, setTable] = useState<number[]>([]);

  const handleGenerate = () => {
    if (typeof number === "number") {
      const newTable = Array.from({ length: 10 }, (_, i) => (i + 1) * number);
      setTable(newTable);
    }
  };

  return (
    <div className="p-8 bg-white min-h-screen text-slate-800">
      <h1 className="text-3xl font-bold mb-6">Calculadora de Tablas de Multiplicar</h1>

      <div className="flex items-center mb-4 gap-4">
        <input
          type="number"
          value={number}
          onChange={(e) => setNumber(e.target.value === "" ? "" : parseInt(e.target.value))}
          placeholder="Ingresa un número"
          className="border border-slate-300 rounded px-4 py-2 text-lg w-40"
        />
        <button
          onClick={handleGenerate}
          className="bg-emerald-600 text-white px-6 py-2 rounded hover:bg-emerald-700 text-lg"
        >
          Generar Tabla
        </button>
      </div>

      {table.length > 0 && (
        <ul className="mt-6 text-xl space-y-2">
          {table.map((value, index) => (
            <li key={index}>
              {number} × {index + 1} = {value}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MultiplicationTable;
