// src/views/PasswordValidator.test.tsx

import { render, screen, fireEvent } from '@testing-library/react';
import PasswordValidator from './PasswordValidator';

describe('PasswordValidator', () => {
  test('renderiza correctamente los elementos principales', () => {
    render(<PasswordValidator />);

    expect(screen.getByText('Validador de Contraseñas')).toBeInTheDocument();
    expect(screen.getByLabelText(/contraseña/i)).toBeInTheDocument();

    expect(screen.getByText(/al menos 8 caracteres/i)).toBeInTheDocument();
    expect(screen.getByText(/contiene un número/i)).toBeInTheDocument();
    expect(screen.getByText(/contiene una letra mayúscula/i)).toBeInTheDocument();
  });

  test('valida requisitos individualmente', () => {
    render(<PasswordValidator />);

    const input = screen.getByPlaceholderText(/escribe tu contraseña/i);

    // Solo longitud
    fireEvent.change(input, { target: { value: 'abcdefgh' } });
    expect(screen.getByText(/al menos 8 caracteres/i).className).toContain('text-green-600');
    expect(screen.getByText(/contiene un número/i).className).toContain('text-red-600');
    expect(screen.getByText(/contiene una letra mayúscula/i).className).toContain('text-red-600');
    expect(screen.queryByText(/contraseña válida/i)).not.toBeInTheDocument();

    // Longitud + número
    fireEvent.change(input, { target: { value: 'abcde123' } });
    expect(screen.getByText(/contiene un número/i).className).toContain('text-green-600');

    // Todos los requisitos cumplidos
    fireEvent.change(input, { target: { value: 'Abcde123' } });
    expect(screen.getByText(/al menos 8 caracteres/i).className).toContain('text-green-600');
    expect(screen.getByText(/contiene un número/i).className).toContain('text-green-600');
    expect(screen.getByText(/contiene una letra mayúscula/i).className).toContain('text-green-600');

    expect(screen.getByText(/contraseña válida/i)).toBeInTheDocument();
  });

  test('no muestra mensaje de contraseña válida si falta algún requisito', () => {
    render(<PasswordValidator />);
    const input = screen.getByPlaceholderText(/escribe tu contraseña/i);

    // Falta mayúscula
    fireEvent.change(input, { target: { value: 'abcdef12' } });
    expect(screen.queryByText(/contraseña válida/i)).not.toBeInTheDocument();
  });
});
