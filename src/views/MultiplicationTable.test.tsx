// src/views/MultiplicationTable.test.tsx

import { render, screen, fireEvent } from '@testing-library/react';
import MultiplicationTable from './MultiplicationTable';

describe('MultiplicationTable', () => {
  test('renderiza correctamente los elementos principales', () => {
    render(<MultiplicationTable />);
    expect(screen.getByText(/Calculadora de Tablas de Multiplicar/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Ingresa un número/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Generar Tabla/i })).toBeInTheDocument();
  });

  test('genera tabla de multiplicar al ingresar número y hacer click', () => {
    render(<MultiplicationTable />);
    const input = screen.getByPlaceholderText(/Ingresa un número/i);
    const button = screen.getByRole('button', { name: /Generar Tabla/i });

    // Ingresar el número 3
    fireEvent.change(input, { target: { value: '3' } });
    fireEvent.click(button);

    // Verificar que se muestre la tabla del 3 del 1 al 10
    for (let i = 1; i <= 10; i++) {
      expect(screen.getByText(`3 × ${i} = ${3 * i}`)).toBeInTheDocument();
    }
  });

  test('no genera tabla si el input está vacío', () => {
    render(<MultiplicationTable />);
    const button = screen.getByRole('button', { name: /Generar Tabla/i });
    fireEvent.click(button);

    // No debe mostrar lista
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  test('actualiza tabla cuando se genera una nueva con otro número', () => {
    render(<MultiplicationTable />);
    const input = screen.getByPlaceholderText(/Ingresa un número/i);
    const button = screen.getByRole('button', { name: /Generar Tabla/i });

    // Primer número
    fireEvent.change(input, { target: { value: '2' } });
    fireEvent.click(button);
    expect(screen.getByText('2 × 1 = 2')).toBeInTheDocument();

    // Cambiar a otro número
    fireEvent.change(input, { target: { value: '5' } });
    fireEvent.click(button);
    expect(screen.getByText('5 × 1 = 5')).toBeInTheDocument();

    // La tabla anterior ya no debe estar
    expect(screen.queryByText('2 × 1 = 2')).not.toBeInTheDocument();
  });
});
