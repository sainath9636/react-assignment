import React from 'react';
import Button from './Button';
import './Table.css';

const Table = React.memo(({ 
  products, 
  onEdit, 
  onDelete,
  className = ''
}) => {
  const handleEdit = (product) => {
    onEdit(product);
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      onDelete(id);
    }
  };

  if (!products || products.length === 0) {
    return (
      <div className="table-empty">
        <p>No products found.</p>
      </div>
    );
  }

  return (
    <div className={`table-container ${className}`}>
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td className="table-cell--name">
                <strong>{product.name}</strong>
              </td>
              <td>
                <span className="category-badge">{product.category}</span>
              </td>
              <td className="table-cell--price">
                ${product.price.toFixed(2)}
              </td>
              <td>
                <span className={`stock-indicator ${
                  product.stock > 10 
                    ? 'stock-indicator--good' 
                    : product.stock > 0 
                    ? 'stock-indicator--low' 
                    : 'stock-indicator--out'
                }`}>
                  {product.stock > 0 ? product.stock : 'Out'}
                </span>
              </td>
              <td className="table-cell--description">
                {product.description || '-'}
              </td>
              <td className="table-cell--actions">
                <div className="table-actions">
                  <Button 
                    variant="outline" 
                    size="small" 
                    onClick={() => handleEdit(product)}
                  >
                    Edit
                  </Button>
                  <Button 
                    variant="danger" 
                    size="small" 
                    onClick={() => handleDelete(product.id, product.name)}
                  >
                    Delete
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});

Table.displayName = 'Table';

export default Table;
