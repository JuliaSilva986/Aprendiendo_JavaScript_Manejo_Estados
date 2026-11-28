import { useState } from 'react';
import ProductItem from './ProductItem';

function ShoppingList() {
    const [producto, setProducto] = useState('');
    const [lista, setLista] = useState([]);

    function agregarProducto(evento) {
        evento.preventDefault();

        if (producto.trim() === '') {
            return;
        }

        const nuevoProducto = {
            id: crypto.randomUUID(),
            nombre: producto.trim()
        };

        setLista(anterior => [...anterior, nuevoProducto]);
        setProducto('');
    }

    function eliminarProducto(id) {
        setLista(anterior =>
            anterior.filter(item => item.id !== id)
        );
    }

    function vaciarLista() {
        setLista([]);
    }

    return (
        <div className="shopping-card">
            <div className="logo">🛒</div>

            <h1>Mi lista de compras</h1>
            <p className="subtitle">
                Organiza tus compras de manera sencilla
            </p>

            <form onSubmit={agregarProducto}>
                <input
                    type="text"
                    placeholder="Escribe un producto..."
                    value={producto}
                    onChange={evento => setProducto(evento.target.value)}
                />

                <button type="submit" className="add-button">
                    Agregar
                </button>
            </form>

            <p className="counter">
                Productos en la lista: {lista.length}
            </p>

            {lista.length === 0 ? (
                <p className="empty">
                    Tu lista de compras está vacía.
                </p>
            ) : (
                <ul className="product-list">
                    {lista.map(item => (
                        <ProductItem
                            key={item.id}
                            nombre={item.nombre}
                            eliminar={() => eliminarProducto(item.id)}
                        />
                    ))}
                </ul>
            )}

            <button
                className="clear-button"
                onClick={vaciarLista}
                disabled={lista.length === 0}
            >
                Vaciar lista
            </button>
        </div>
    );
}

export default ShoppingList;