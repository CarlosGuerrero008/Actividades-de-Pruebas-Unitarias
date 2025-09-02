// src/views/ClickCounter.tsx

import React, { useEffect, useState } from "react";

const LOCAL_STORAGE_KEY = "click_counter_value";

const ClickCounter: React.FC = () => {
  const [count, setCount] = useState(0);

  // Cargar el contador desde localStorage al montar el componente
  useEffect(() => {
    const storedCount = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (storedCount !== null) {
      setCount(parseInt(storedCount));
    }
  }, []);

  // Actualizar localStorage cada vez que cambia el contador
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, count.toString());
  }, [count]);

  const handleClick = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <div className="p-8 bg-white min-h-screen text-slate-800 flex flex-col items-start gap-6">
      <h1 className="text-3xl font-bold">Contador de Clics con Almacenamiento</h1>

      <p className="text-xl">Has hecho clic <span className="font-semibold">{count}</span> veces.</p>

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
