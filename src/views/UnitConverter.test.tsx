// src/views/UnitConverter.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import UnitConverter from './UnitConverter';

describe('UnitConverter', () => {
  test('convierte correctamente de Celsius a Fahrenheit', () => {
    render(<UnitConverter />);

    const celsiusInput = screen.getByPlaceholderText('Ingresa °C') as HTMLInputElement;
    const convertButton = screen.getByRole('button', { name: /convertir/i });
    const fahrenheitOutput = screen.getByPlaceholderText('Resultado') as HTMLInputElement;

    // Simular ingreso de 100°C
    fireEvent.change(celsiusInput, { target: { value: '100' } });

    // Click en el botón "Convertir"
    fireEvent.click(convertButton);

    // Debe mostrar 212°F
    expect(fahrenheitOutput.value).toBe('212');
  });

  test('no convierte si el input está vacío', () => {
    render(<UnitConverter />);

    const convertButton = screen.getByRole('button', { name: /convertir/i });
    const fahrenheitOutput = screen.getByPlaceholderText('Resultado') as HTMLInputElement;

    // Click sin ingresar valor
    fireEvent.click(convertButton);

    // No debe mostrar ningún resultado
    expect(fahrenheitOutput.value).toBe('');
  });
});
