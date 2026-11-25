// mockProducts.js
// WHY: We simulate a backend database using a static seed array.
// On first app load, this seed is copied into localStorage so the app
// behaves like it has persistent data without needing a real server/API.

export const CATEGORIES = [
  'Electronics',
  'Groceries',
  'Stationery',
  'Furniture',
  'Apparel',
];

export const LOW_STOCK_THRESHOLD = 10;

const mockProducts = [
  {
    id: 'p1',
    name: 'Wireless Mouse',
    sku: 'ELEC-001',
    category: 'Electronics',
    quantity: 45,
    price: 799,
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'p2',
    name: 'Mechanical Keyboard',
    sku: 'ELEC-002',
    category: 'Electronics',
    quantity: 8,
    price: 2999,
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'p3',
    name: 'Basmati Rice 5kg',
    sku: 'GROC-001',
    category: 'Groceries',
    quantity: 120,
    price: 650,
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'p4',
    name: 'Ballpoint Pen (Box of 10)',
    sku: 'STAT-001',
    category: 'Stationery',
    quantity: 5,
    price: 120,
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'p5',
    name: 'Office Chair',
    sku: 'FURN-001',
    category: 'Furniture',
    quantity: 12,
    price: 5499,
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'p6',
    name: 'Cotton T-Shirt',
    sku: 'APRL-001',
    category: 'Apparel',
    quantity: 3,
    price: 499,
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'p7',
    name: 'A4 Notebook Pack',
    sku: 'STAT-002',
    category: 'Stationery',
    quantity: 60,
    price: 250,
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'p8',
    name: '27" Monitor',
    sku: 'ELEC-003',
    category: 'Electronics',
    quantity: 2,
    price: 15999,
    updatedAt: new Date().toISOString(),
  },
];

export default mockProducts;
