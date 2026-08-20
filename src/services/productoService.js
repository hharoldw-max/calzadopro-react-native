import { API_BASE_URL, PRODUCTOS_ENDPOINT } from '../config/apiConfig';

export async function fetchProductos() {
  const response = await fetch(`${API_BASE_URL}${PRODUCTOS_ENDPOINT}`, {
    method: 'GET',
  });

  if (!response.ok) {
    throw new Error(`Error ${response.status}: no se pudo obtener los productos`);
  }

  return await response.json();
}