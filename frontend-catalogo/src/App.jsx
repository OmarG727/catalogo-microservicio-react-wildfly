import { useState, useEffect } from 'react';

const API_URL = 'http://localhost:8080/catalogo-microservicio-1.0-SNAPSHOT/api/v1/productos';

function App() {
  const [productos, setProductos] = useState([]);
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');

  // Cargar productos al iniciar
  const cargarProductos = async () => {
    try {
      const respuesta = await fetch(API_URL);
      const datos = await respuesta.json();
      setProductos(datos);
    } catch (error) {
      console.error('Error conectando con el microservicio:', error);
    }
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  // Crear nuevo producto (POST)
  const agregarProducto = async (e) => {
    e.preventDefault();
    const nuevoProducto = {
      nombre,
      precio: parseFloat(precio),
      stock: parseInt(stock, 10)
    };
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevoProducto)
    });
    setNombre('');
    setPrecio('');
    setStock('');
    cargarProductos();
  };

  // Eliminar producto (DELETE)
  const eliminarProducto = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    cargarProductos();
  };

  return (
    <div style={{ maxWidth: '700px', margin: '30px auto', fontFamily: 'sans-serif' }}>
      <h2>Microservicio de Catálogo (Jakarta EE + MySQL + React)</h2>

      <form onSubmit={agregarProducto} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Nombre del producto"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
        <input
          type="number"
          step="0.01"
          placeholder="Precio ($)"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          required
        />
        <button type="submit">Guardar</button>
      </form>

      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Producto</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((prod) => (
            <tr key={prod.id}>
              <td>{prod.id}</td>
              <td>{prod.nombre}</td>
              <td>${prod.precio.toFixed(2)}</td>
              <td>{prod.stock}</td>
              <td>
                <button onClick={() => eliminarProducto(prod.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;