import React, { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import SearchBar from './components/SearchBar/SearchBar';
import ProductList from './components/ProductList/ProductList';
import ProductForm from './components/ProductForm/ProductForm';
import Button from './components/UI/Button';
import { setModalOpen } from './store/slices/productSlice';
import './App.css';

const App = React.memo(() => {
  const dispatch = useDispatch();

  const handleAddProduct = useCallback(() => {
    dispatch(setModalOpen(true));
  }, [dispatch]);

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <h1 className="app-title">Product Management System</h1>
          <Button
            variant="success"
            size="medium"
            onClick={handleAddProduct}
            className="add-product-btn"
          >
            + Add Product
          </Button>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          <SearchBar />
          <ProductList />
        </div>
      </main>

      <ProductForm />
    </div>
  );
});

App.displayName = 'App';

export default App;
