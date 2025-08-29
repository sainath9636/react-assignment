import React from 'react';
import Button from './Button';
import './Card.css';

const Card = React.memo(({ 
  product, 
  onEdit, 
  onDelete,
  className = ''
}) => {
  const { id, name, price, category, stock, description } = product;

  const handleEdit = () => {
    onEdit(product);
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      onDelete(id);
    }
  };

  return (
    <div className={`card ${className}`}>
      <div className="card-header">
        <h3 className="card-title">{name}</h3>
        <span className="card-category">{category}</span>
      </div>
      
      <div className="card-body">
        <div className="card-price">${price.toFixed(2)}</div>
        <div className="card-stock">
          <span className={`stock-badge ${stock > 10 ? 'stock-badge--good' : stock > 0 ? 'stock-badge--low' : 'stock-badge--out'}`}>
            {stock > 0 ? `${stock} in stock` : 'Out of stock'}
          </span>
        </div>
        {description && (
          <p className="card-description">{description}</p>
        )}
      </div>
      
      <div className="card-actions">
        <Button 
          variant="outline" 
          size="small" 
          onClick={handleEdit}
        >
          Edit
        </Button>
        <Button 
          variant="danger" 
          size="small" 
          onClick={handleDelete}
        >
          Delete
        </Button>
      </div>
    </div>
  );
});

Card.displayName = 'Card';

export default Card;
