import React, { useState, useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Input from '../UI/Input';
import Button from '../UI/Button';
import Modal from '../UI/Modal';
import {
  selectEditingProduct,
  selectIsModalOpen,
  addProduct,
  updateProduct,
  setModalOpen,
  setEditingProduct,
} from '../../store/slices/productSlice';
import './ProductForm.css';

const ProductForm = React.memo(() => {
  const dispatch = useDispatch();
  const editingProduct = useSelector(selectEditingProduct);
  const isModalOpen = useSelector(selectIsModalOpen);
  
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    stock: '',
    description: '',
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  useEffect(() => {
    if (isModalOpen && editingProduct) {
      setFormData({
        name: editingProduct.name || '',
        price: editingProduct.price?.toString() || '',
        category: editingProduct.category || '',
        stock: editingProduct.stock?.toString() || '',
        description: editingProduct.description || '',
      });
    } else if (isModalOpen && !editingProduct) {
      setFormData({
        name: '',
        price: '',
        category: '',
        stock: '',
        description: '',
      });
    }
    setErrors({});
  }, [isModalOpen, editingProduct]);

  const validateForm = useCallback(() => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Product name must be at least 2 characters';
    }

    if (!formData.price.trim()) {
      newErrors.price = 'Price is required';
    } else {
      const price = parseFloat(formData.price);
      if (isNaN(price) || price <= 0) {
        newErrors.price = 'Price must be a positive number';
      } else if (price > 999999) {
        newErrors.price = 'Price cannot exceed $999,999';
      }
    }

    if (!formData.category.trim()) {
      newErrors.category = 'Category is required';
    } else if (formData.category.trim().length < 2) {
      newErrors.category = 'Category must be at least 2 characters';
    }

    if (formData.stock.trim()) {
      const stock = parseInt(formData.stock, 10);
      if (isNaN(stock) || stock < 0) {
        newErrors.stock = 'Stock must be a non-negative number';
      } else if (stock > 999999) {
        newErrors.stock = 'Stock cannot exceed 999,999';
      }
    }

    if (formData.description.trim() && formData.description.trim().length > 500) {
      newErrors.description = 'Description cannot exceed 500 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  }, [errors]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const productData = {
        name: formData.name.trim(),
        price: parseFloat(formData.price),
        category: formData.category.trim(),
        stock: formData.stock.trim() ? parseInt(formData.stock, 10) : 0,
        description: formData.description.trim(),
      };

      if (editingProduct) {
        dispatch(updateProduct({
          ...productData,
          id: editingProduct.id,
        }));
      } else {
        dispatch(addProduct(productData));
      }

      dispatch(setModalOpen(false));
      dispatch(setEditingProduct(null));
    } catch (error) {
      console.error('Error saving product:', error);
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, editingProduct, validateForm, dispatch]);

  const handleClose = useCallback(() => {
    dispatch(setModalOpen(false));
    dispatch(setEditingProduct(null));
  }, [dispatch]);

  return (
    <Modal
      isOpen={isModalOpen}
      onClose={handleClose}
      title={editingProduct ? 'Edit Product' : 'Add New Product'}
      size="medium"
    >
      <form onSubmit={handleSubmit} className="product-form">
        <div className="form-row">
          <Input
            label="Product Name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            error={errors.name}
            required
            placeholder="Enter product name"
          />
        </div>

        <div className="form-row form-row--two-cols">
          <Input
            label="Price"
            name="price"
            type="number"
            step="0.01"
            min="0"
            max="999999"
            value={formData.price}
            onChange={handleInputChange}
            error={errors.price}
            required
            placeholder="0.00"
          />
          
          <Input
            label="Stock"
            name="stock"
            type="number"
            min="0"
            max="999999"
            value={formData.stock}
            onChange={handleInputChange}
            error={errors.stock}
            placeholder="0"
          />
        </div>

        <div className="form-row">
          <div className="input-group">
            <label htmlFor="category" className="input-label">
              Category
              <span className="input-required">*</span>
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              className={`input ${errors.category ? 'input--error' : ''}`}
              required
            >
              <option value="">Select a category</option>
              <option value="Electronics">Electronics</option>
              <option value="Computers">Computers</option>
              <option value="Footwear">Footwear</option>
              <option value="Clothing">Clothing</option>
              <option value="Books">Books</option>
              <option value="Home & Garden">Home & Garden</option>
              <option value="Sports">Sports</option>
              <option value="Beauty">Beauty</option>
              <option value="Automotive">Automotive</option>
              <option value="Toys">Toys</option>
            </select>
            {errors.category && (
              <span className="input-error-message">{errors.category}</span>
            )}
          </div>
        </div>

        <div className="form-row">
          <div className="input-group">
            <label htmlFor="description" className="input-label">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter product description (optional)"
              className={`textarea ${errors.description ? 'textarea--error' : ''}`}
              rows="4"
              maxLength="500"
            />
            {errors.description && (
              <span className="input-error-message">{errors.description}</span>
            )}
            <div className="textarea-counter">
              {formData.description.length}/500 characters
            </div>
          </div>
        </div>

        <div className="form-actions">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            disabled={isSubmitting}
          >
            {isSubmitting 
              ? (editingProduct ? 'Updating...' : 'Adding...') 
              : (editingProduct ? 'Update Product' : 'Add Product')
            }
          </Button>
        </div>
      </form>
    </Modal>
  );
});

ProductForm.displayName = 'ProductForm';

export default ProductForm;
