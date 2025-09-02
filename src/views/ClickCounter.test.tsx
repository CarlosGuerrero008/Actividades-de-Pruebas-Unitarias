import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ClickCounter from './ClickCounter';

describe('ClickCounter', () => {
  const LOCAL_STORAGE_KEY = 'click_counter_value';

  beforeEach(() => {
    // Mock localStorage con jest para tener control total
    Storage.prototype.getItem = jest.fn();
    Storage.prototype.setItem = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('renderiza con el contador inicial en 0 si localStorage está vacío', async () => {
    (localStorage.getItem as jest.Mock).mockReturnValue(null);

    render(<ClickCounter />);

    // Como useEffect es async, esperamos que aparezca el texto
    await waitFor(() => {
      expect(screen.getByText(/has hecho clic/i)).toHaveTextContent('Has hecho clic 0 veces.');
    });
  });

  test('carga el contador desde localStorage si existe', async () => {
    (localStorage.getItem as jest.Mock).mockReturnValue('5');

    render(<ClickCounter />);

    await waitFor(() => {
      expect(screen.getByText(/has hecho clic/i)).toHaveTextContent('Has hecho clic 5 veces.');
    });
  });

  test('incrementa el contador y actualiza localStorage al hacer clic', async () => {
    (localStorage.getItem as jest.Mock).mockReturnValue(null);

    render(<ClickCounter />);
    const button = screen.getByRole('button', { name: /hacer clic/i });

    fireEvent.click(button);

    // Esperamos que se actualice el contador en pantalla y localStorage.setItem haya sido llamado
    await waitFor(() => {
      expect(screen.getByText(/has hecho clic/i)).toHaveTextContent('Has hecho clic 1 veces.');
      expect(localStorage.setItem).toHaveBeenCalledWith(LOCAL_STORAGE_KEY, '1');
    });

    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText(/has hecho clic/i)).toHaveTextContent('Has hecho clic 2 veces.');
      expect(localStorage.setItem).toHaveBeenCalledWith(LOCAL_STORAGE_KEY, '2');
    });
  });
});
