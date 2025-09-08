// src/views/ClickCounter.tsx
import React, { useEffect, useState } from "react";

const LOCAL_STORAGE_KEY = "click_counter_value";

const ClickCounter: React.FC = () => {
  const [count, setCount] = useState<number>(() => {
    // Se ejecuta solo al inicio (lazy initializer)
    const storedCount = localStorage.getItem(LOCAL_STORAGE_KEY);
    return storedCount ? Number(storedCount) : 0;
  });

  // Guardar en localStorage cada vez que cambia
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, String(count));
  }, [count]);

  const handleClick = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <div className="p-8 bg-white min-h-screen text-slate-800 flex flex-col items-start gap-6">
      <h1 className="text-3xl font-bold">Contador de Clics con Almacenamiento</h1>

      <p className="text-xl">
        Has hecho clic <span className="font-semibold">{count}</span> veces.
      </p>

      <button
        onClick={handleClick}
        className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 text-lg"
      >
        Hacer clic
      </button>
    </div>
  );
};

export default ClickCounter;
