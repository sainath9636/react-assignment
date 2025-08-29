import { createSlice } from '@reduxjs/toolkit';

const initialProducts = [
  {
    id: 1,
    name: 'iPhone 15 Pro',
    price: 999,
    category: 'Electronics',
    stock: 50,
    description: 'Latest iPhone with advanced features'
  },
  {
    id: 2,
    name: 'Samsung Galaxy S24',
    price: 899,
    category: 'Electronics',
    stock: 30,
    description: 'Premium Android smartphone'
  },
  {
    id: 3,
    name: 'MacBook Air M3',
    price: 1299,
    category: 'Computers',
    stock: 25,
    description: 'Lightweight laptop with M3 chip'
  },
  {
    id: 4,
    name: 'Nike Air Max',
    price: 120,
    category: 'Footwear',
    stock: 100,
    description: 'Comfortable running shoes'
  },
  {
    id: 5,
    name: 'Sony WH-1000XM5',
    price: 399,
    category: 'Electronics',
    stock: 40,
    description: 'Noise-canceling headphones'
  },
  {
    id: 6,
    name: 'Adidas Ultraboost',
    price: 180,
    category: 'Footwear',
    stock: 75,
    description: 'Premium running shoes'
  },
  {
    id: 7,
    name: 'iPad Pro',
    price: 1099,
    category: 'Electronics',
    stock: 35,
    description: 'Professional tablet for creative work'
  },
  {
    id: 8,
    name: 'Dell XPS 13',
    price: 1199,
    category: 'Computers',
    stock: 20,
    description: 'Compact and powerful laptop'
  }
];

const initialState = {
  products: initialProducts,
  filteredProducts: initialProducts,
  searchTerm: '',
  viewMode: 'card',
  currentPage: 1,
  itemsPerPage: 6,
  isLoading: false,
  editingProduct: null,
  isModalOpen: false,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addProduct: (state, action) => {
      const newProduct = {
        ...action.payload,
        id: Math.max(...state.products.map(p => p.id), 0) + 1,
      };
      state.products.push(newProduct);
      productSlice.caseReducers.filterProducts(state);
    },
    
    updateProduct: (state, action) => {
      const index = state.products.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.products[index] = action.payload;
        productSlice.caseReducers.filterProducts(state);
      }
    },
    
    deleteProduct: (state, action) => {
      state.products = state.products.filter(p => p.id !== action.payload);
      productSlice.caseReducers.filterProducts(state);
    },
    
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
      state.currentPage = 1;
      productSlice.caseReducers.filterProducts(state);
    },
    
    filterProducts: (state) => {
      if (!state.searchTerm.trim()) {
        state.filteredProducts = state.products;
      } else {
        state.filteredProducts = state.products.filter(product =>
          product.name.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
          product.category.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
          product.description.toLowerCase().includes(state.searchTerm.toLowerCase())
        );
      }
    },
    
    setViewMode: (state, action) => {
      state.viewMode = action.payload;
    },
    
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    
    setItemsPerPage: (state, action) => {
      state.itemsPerPage = action.payload;
      state.currentPage = 1;
    },
    
    setEditingProduct: (state, action) => {
      state.editingProduct = action.payload;
    },
    
    setModalOpen: (state, action) => {
      state.isModalOpen = action.payload;
      if (!action.payload) {
        state.editingProduct = null;
      }
    },
    
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
  },
});

export const {
  addProduct,
  updateProduct,
  deleteProduct,
  setSearchTerm,
  filterProducts,
  setViewMode,
  setCurrentPage,
  setItemsPerPage,
  setEditingProduct,
  setModalOpen,
  setLoading,
} = productSlice.actions;

export const selectAllProducts = (state) => state.products.products;
export const selectFilteredProducts = (state) => state.products.filteredProducts;
export const selectSearchTerm = (state) => state.products.searchTerm;
export const selectViewMode = (state) => state.products.viewMode;
export const selectCurrentPage = (state) => state.products.currentPage;
export const selectItemsPerPage = (state) => state.products.itemsPerPage;
export const selectEditingProduct = (state) => state.products.editingProduct;
export const selectIsModalOpen = (state) => state.products.isModalOpen;
export const selectIsLoading = (state) => state.products.isLoading;

export const selectPaginatedProducts = (state) => {
  const { filteredProducts, currentPage, itemsPerPage } = state.products;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  return filteredProducts.slice(startIndex, endIndex);
};

export const selectTotalPages = (state) => {
  const { filteredProducts, itemsPerPage } = state.products;
  return Math.ceil(filteredProducts.length / itemsPerPage);
};

export default productSlice.reducer;
