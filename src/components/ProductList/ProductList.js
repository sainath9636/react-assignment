import React, { useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Card from '../UI/Card';
import Table from '../UI/Table';
import Button from '../UI/Button';
import Pagination from '../UI/Pagination';
import {
  selectPaginatedProducts,
  selectViewMode,
  selectCurrentPage,
  selectTotalPages,
  selectItemsPerPage,
  selectFilteredProducts,
  setViewMode,
  setCurrentPage,
  setItemsPerPage,
  deleteProduct,
  setEditingProduct,
  setModalOpen,
} from '../../store/slices/productSlice';
import './ProductList.css';

const ProductList = React.memo(() => {
  const dispatch = useDispatch();
  const products = useSelector(selectPaginatedProducts);
  const allFilteredProducts = useSelector(selectFilteredProducts);
  const viewMode = useSelector(selectViewMode);
  const currentPage = useSelector(selectCurrentPage);
  const totalPages = useSelector(selectTotalPages);
  const itemsPerPage = useSelector(selectItemsPerPage);

  const handleViewModeChange = useCallback((mode) => {
    dispatch(setViewMode(mode));
  }, [dispatch]);

  const handlePageChange = useCallback((page) => {
    dispatch(setCurrentPage(page));
  }, [dispatch]);

  const handleItemsPerPageChange = useCallback((items) => {
    dispatch(setItemsPerPage(items));
  }, [dispatch]);

  const handleEdit = useCallback((product) => {
    dispatch(setEditingProduct(product));
    dispatch(setModalOpen(true));
  }, [dispatch]);

  const handleDelete = useCallback((productId) => {
    dispatch(deleteProduct(productId));
  }, [dispatch]);

  if (!products || products.length === 0) {
    return (
      <div className="product-list-empty">
        <div className="empty-state">
          <h3>No products found</h3>
          <p>Try adjusting your search criteria or add some products.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="product-list">
      <div className="product-list-header">
        <div className="view-toggle">
          <Button
            variant={viewMode === 'card' ? 'primary' : 'outline'}
            size="small"
            onClick={() => handleViewModeChange('card')}
            className="view-toggle-btn"
          >
            <span className="view-icon">⊞</span>
            Card View
          </Button>
          <Button
            variant={viewMode === 'table' ? 'primary' : 'outline'}
            size="small"
            onClick={() => handleViewModeChange('table')}
            className="view-toggle-btn"
          >
            <span className="view-icon">☰</span>
            Table View
          </Button>
        </div>
        
        <div className="results-count">
          {allFilteredProducts.length} product{allFilteredProducts.length !== 1 ? 's' : ''} found
        </div>
      </div>

      <div className="product-list-content">
        {viewMode === 'card' ? (
          <div className="product-grid">
            {products.map((product) => (
              <Card
                key={product.id}
                product={product}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <Table
            products={products}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        itemsPerPage={itemsPerPage}
        onItemsPerPageChange={handleItemsPerPageChange}
        totalItems={allFilteredProducts.length}
      />
    </div>
  );
});

ProductList.displayName = 'ProductList';

export default ProductList;
