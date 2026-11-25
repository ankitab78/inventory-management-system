
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import mockProducts, { LOW_STOCK_THRESHOLD } from '../data/mockProducts';

const InventoryContext = createContext(undefined);

const STORAGE_KEY = 'ims_products';
const MOVEMENTS_KEY = 'nexora_stock_movements';
const FAKE_DELAY_MS = 400;

export const InventoryProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [movements, setMovements] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load products and stock movement history
  useEffect(() => {
    let isMounted = true;

    const timer = setTimeout(() => {
      try {
        const rawProducts = localStorage.getItem(STORAGE_KEY);
        const rawMovements = localStorage.getItem(MOVEMENTS_KEY);

        const productData = rawProducts
          ? JSON.parse(rawProducts)
          : mockProducts;

        const movementData = rawMovements
          ? JSON.parse(rawMovements)
          : [];

        if (!rawProducts) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(mockProducts));
        }

        if (!rawMovements) {
          localStorage.setItem(MOVEMENTS_KEY, JSON.stringify([]));
        }

        if (isMounted) {
          setProducts(productData);
          setMovements(movementData);
          setIsLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError('Failed to load inventory data. Please refresh the page.');
          setIsLoading(false);
        }
      }
    }, FAKE_DELAY_MS);

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, []);

  // Persist products
  const persist = useCallback((nextProducts) => {
    setProducts(nextProducts);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextProducts));
  }, []);

  // Persist movement history
  const persistMovements = useCallback((nextMovements) => {
    setMovements(nextMovements);
    localStorage.setItem(MOVEMENTS_KEY, JSON.stringify(nextMovements));
  }, []);

  // Record a stock movement
  const recordMovement = useCallback(
    ({ product, type, quantity, reason, previousStock, newStock }) => {
      const movement = {
        id: `m_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        productId: product.id,
        productName: product.name,
        sku: product.sku,
        type,
        quantity: Number(quantity),
        reason: reason || 'No reason provided',
        previousStock: Number(previousStock),
        newStock: Number(newStock),
        date: new Date().toISOString(),
      };

      const nextMovements = [movement, ...movements];

      persistMovements(nextMovements);

      return movement;
    },
    [movements, persistMovements]
  );

  // Add product
  const addProduct = useCallback(
    (product) => {
      const newProduct = {
        ...product,
        id: `p_${Date.now()}`,
        quantity: Number(product.quantity),
        price: Number(product.price),
        updatedAt: new Date().toISOString(),
      };

      persist([newProduct, ...products]);
      return newProduct;
    },
    [products, persist]
  );

  // Update product and record manual stock adjustment
  const updateProduct = useCallback(
    (id, updates) => {
      const existingProduct = products.find((p) => p.id === id);

      if (!existingProduct) return;

      const updatedQuantity = Number(
        updates.quantity ?? existingProduct.quantity
      );

      const next = products.map((p) =>
        p.id === id
          ? {
              ...p,
              ...updates,
              quantity: updatedQuantity,
              price: Number(updates.price ?? p.price),
              updatedAt: new Date().toISOString(),
            }
          : p
      );

      persist(next);

      // Log manual stock changes
      if (updatedQuantity !== Number(existingProduct.quantity)) {
        recordMovement({
          product: existingProduct,
          type: 'ADJUSTMENT',
          quantity: Math.abs(
            updatedQuantity - Number(existingProduct.quantity)
          ),
          reason: 'Stock updated manually from product edit',
          previousStock: existingProduct.quantity,
          newStock: updatedQuantity,
        });
      }
    },
    [products, persist, recordMovement]
  );

  // Stock In / Stock Out
  const adjustStock = useCallback(
    (id, type, quantity, reason = '') => {
      const amount = Number(quantity);

      if (!Number.isFinite(amount) || amount <= 0) {
        return { success: false, message: 'Enter a valid quantity.' };
      }

      if (!['STOCK_IN', 'STOCK_OUT'].includes(type)) {
        return { success: false, message: 'Invalid stock movement type.' };
      }

      const product = products.find((p) => p.id === id);

      if (!product) {
        return { success: false, message: 'Product not found.' };
      }

      const previousStock = Number(product.quantity);

      const newStock =
        type === 'STOCK_IN'
          ? previousStock + amount
          : previousStock - amount;

      if (newStock < 0) {
        return {
          success: false,
          message: `Insufficient stock. Available quantity: ${previousStock}`,
        };
      }

      const nextProducts = products.map((p) =>
        p.id === id
          ? {
              ...p,
              quantity: newStock,
              updatedAt: new Date().toISOString(),
            }
          : p
      );

      persist(nextProducts);

      recordMovement({
        product,
        type,
        quantity: amount,
        reason,
        previousStock,
        newStock,
      });

      return {
        success: true,
        message: 'Stock updated successfully.',
        newStock,
      };
    },
    [products, persist, recordMovement]
  );

  // Delete product
  const deleteProduct = useCallback(
    (id) => {
      persist(products.filter((p) => p.id !== id));
    },
    [products, persist]
  );

  const getProductById = useCallback(
    (id) => products.find((p) => p.id === id),
    [products]
  );

  // Derived values
  const lowStockProducts = useMemo(
    () => products.filter((p) => p.quantity <= LOW_STOCK_THRESHOLD),
    [products]
  );

  const totalInventoryValue = useMemo(
    () => products.reduce((sum, p) => sum + p.quantity * p.price, 0),
    [products]
  );

  const totalUnits = useMemo(
    () => products.reduce((sum, p) => sum + p.quantity, 0),
    [products]
  );

  const value = useMemo(
    () => ({
      products,
      movements,
      isLoading,
      error,
      addProduct,
      updateProduct,
      adjustStock,
      deleteProduct,
      getProductById,
      lowStockProducts,
      totalInventoryValue,
      totalUnits,
    }),
    [
      products,
      movements,
      isLoading,
      error,
      addProduct,
      updateProduct,
      adjustStock,
      deleteProduct,
      getProductById,
      lowStockProducts,
      totalInventoryValue,
      totalUnits,
    ]
  );

  return (
    <InventoryContext.Provider value={value}>
      {children}
    </InventoryContext.Provider>
  );
};

export const useInventory = () => {
  const ctx = useContext(InventoryContext);

  if (ctx === undefined) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }

  return ctx;
};
