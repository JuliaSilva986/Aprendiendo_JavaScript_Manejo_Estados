function ProductItem({ nombre, eliminar }) {
    return (
        <li className="product-item">
            <span>{nombre}</span>

            <button
                className="delete-button"
                onClick={eliminar}
            >
                Eliminar
            </button>
        </li>
    );
}

export default ProductItem;