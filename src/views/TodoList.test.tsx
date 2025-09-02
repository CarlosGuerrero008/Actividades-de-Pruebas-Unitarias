// src/views/TodoList.test.tsx

import { render, screen, fireEvent } from '@testing-library/react';
import TodoList from './TodoList';

describe('TodoList', () => {
  test('muestra mensaje cuando no hay tareas', () => {
    render(<TodoList />);
    expect(screen.getByText(/no hay tareas aún/i)).toBeInTheDocument();
  });

  test('agrega una nueva tarea a la lista', () => {
    render(<TodoList />);

    const input = screen.getByPlaceholderText('Escribe una tarea') as HTMLInputElement;
    const addButton = screen.getByRole('button', { name: /agregar/i });

    // Escribir en el input
    fireEvent.change(input, { target: { value: 'Comprar pan' } });
    fireEvent.click(addButton);

    // La tarea debe aparecer en la lista
    expect(screen.getByText('Comprar pan')).toBeInTheDocument();

    // El mensaje de "no hay tareas" ya no debe estar
    expect(screen.queryByText(/no hay tareas aún/i)).not.toBeInTheDocument();

    // El input debe vaciarse
    expect(input.value).toBe('');
  });

  test('no agrega una tarea vacía', () => {
    render(<TodoList />);

    const input = screen.getByPlaceholderText('Escribe una tarea') as HTMLInputElement;
    const addButton = screen.getByRole('button', { name: /agregar/i });

    fireEvent.change(input, { target: { value: '   ' } }); // solo espacios
    fireEvent.click(addButton);

    // No debería agregarse ninguna tarea
    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
    expect(screen.getByText(/no hay tareas aún/i)).toBeInTheDocument();
  });

  test('elimina una tarea de la lista', () => {
    render(<TodoList />);

    const input = screen.getByPlaceholderText('Escribe una tarea') as HTMLInputElement;
    const addButton = screen.getByRole('button', { name: /agregar/i });

    // Agregar tarea
    fireEvent.change(input, { target: { value: 'Estudiar React' } });
    fireEvent.click(addButton);

    const deleteButton = screen.getByRole('button', { name: /eliminar/i });
    fireEvent.click(deleteButton);

    // La tarea debe desaparecer
    expect(screen.queryByText('Estudiar React')).not.toBeInTheDocument();

    // El mensaje "No hay tareas" debe reaparecer
    expect(screen.getByText(/no hay tareas aún/i)).toBeInTheDocument();
  });
});
