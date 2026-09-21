export async function obtenerSeguimiento() {
    const response = await fetch(`/api/seguimiento/`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await response.json();
    return data;
}