// validators.js
// WHY a separate utils file: keeping validation logic out of components
// makes it reusable (Add form + Edit form share it) and easy to unit test
// in isolation, without needing to render any React component.

/**
 * Validates a product form's field values.
 * @param {{name:string, sku:string, category:string, quantity:string|number, price:string|number}} values
 * @param {Array<{id:string, sku:string}>} existingProducts - used to check SKU uniqueness
 * @param {string|null} currentId - id of product being edited (excluded from uniqueness check)
 * @returns {{errors: Object, isValid: boolean}}
 */
export function validateProductForm(values, existingProducts = [], currentId = null) {
  const errors = {};

  // --- Name ---
  if (!values.name || !values.name.trim()) {
    errors.name = 'Product name is required.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Product name must be at least 2 characters.';
  }

  // --- SKU ---
  if (!values.sku || !values.sku.trim()) {
    errors.sku = 'SKU is required.';
  } else if (!/^[A-Za-z0-9-]+$/.test(values.sku.trim())) {
    errors.sku = 'SKU can only contain letters, numbers, and hyphens.';
  } else {
    // WHY: SKU must be unique across the catalog (like a real inventory system)
    const duplicate = existingProducts.some(
      (p) => p.sku.toLowerCase() === values.sku.trim().toLowerCase() && p.id !== currentId
    );
    if (duplicate) {
      errors.sku = 'This SKU is already in use by another product.';
    }
  }

  // --- Category ---
  if (!values.category) {
    errors.category = 'Please select a category.';
  }

  // --- Quantity ---
  if (values.quantity === '' || values.quantity === null || values.quantity === undefined) {
    errors.quantity = 'Quantity is required.';
  } else if (isNaN(Number(values.quantity))) {
    errors.quantity = 'Quantity must be a number.';
  } else if (Number(values.quantity) < 0) {
    errors.quantity = 'Quantity cannot be negative.';
  } else if (!Number.isInteger(Number(values.quantity))) {
    errors.quantity = 'Quantity must be a whole number.';
  }

  // --- Price ---
  if (values.price === '' || values.price === null || values.price === undefined) {
    errors.price = 'Price is required.';
  } else if (isNaN(Number(values.price))) {
    errors.price = 'Price must be a number.';
  } else if (Number(values.price) <= 0) {
    errors.price = 'Price must be greater than 0.';
  }

  return { errors, isValid: Object.keys(errors).length === 0 };
}
