
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useInventory } from '../context/InventoryContext';
import { validateProductForm } from '../utils/validators';
import { CATEGORIES } from '../data/mockProducts';

const EMPTY_FORM = { name: '', sku: '', category: '', quantity: '', price: '' };

const formatCurrency = (value) =>
  `₹${Number(value || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;

const AddEditProduct = () => {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const { products, getProductById, addProduct, updateProduct } = useInventory();

  const [formValues, setFormValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      const existing = getProductById(id);

      if (existing) {
        setFormValues({
          name: existing.name,
          sku: existing.sku,
          category: existing.category,
          quantity: String(existing.quantity),
          price: String(existing.price),
        });
      } else {
        setNotFound(true);
      }
    } else {
      setFormValues(EMPTY_FORM);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isEditMode]);

  const handleChange = (field) => (e) => {
    const val = e.target.value;

    setFormValues((prev) => ({ ...prev, [field]: val }));

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { errors: validationErrors, isValid } = validateProductForm(
      formValues,
      products,
      isEditMode ? id : null
    );

    setErrors(validationErrors);

    if (!isValid) return;

    setIsSubmitting(true);

    setTimeout(() => {
      if (isEditMode) {
        updateProduct(id, formValues);
      } else {
        addProduct(formValues);
      }

      setIsSubmitting(false);
      navigate('/products');
    }, 300);
  };

  const totalValue = Number(formValues.quantity || 0) * Number(formValues.price || 0);

  if (notFound) {
    return (
      <div className="page">
        <div className="empty-state">
          <h3>Product not found</h3>
          <p>The product you're trying to edit doesn't exist or was deleted.</p>
          <button className="btn btn-primary" onClick={() => navigate('/products')}>
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page form-page">
      <div className="form-page-heading">
        <div>
          <span className="dashboard-eyebrow">INVENTORY MANAGEMENT</span>
          <h1>{isEditMode ? 'Edit Product' : 'Add New Product'}</h1>
          <p className="page-subtitle">
            {isEditMode
              ? 'Update product information and inventory details.'
              : 'Add a new item to your inventory.'}
          </p>
        </div>

        <button
          type="button"
          className="btn btn-secondary form-back-btn"
          onClick={() => navigate('/products')}
        >
          ← Back to Products
        </button>
      </div>

      <form className="product-form product-form-modern" onSubmit={handleSubmit} noValidate>
        {/* Product Information */}
        <section className="form-section">
          <div className="form-section-heading">
            <div className="form-section-icon">📦</div>
            <div>
              <h2>Product Information</h2>
              <p>Basic details to identify and organize your product.</p>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="name">Product Name <span>*</span></label>
            <input
              id="name"
              type="text"
              value={formValues.name}
              onChange={handleChange('name')}
              className={errors.name ? 'input-error' : ''}
              placeholder="e.g. Wireless Mouse"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />
            {errors.name && <span className="field-error" id="name-error">{errors.name}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="sku">SKU <span>*</span></label>
              <input
                id="sku"
                type="text"
                value={formValues.sku}
                onChange={handleChange('sku')}
                className={errors.sku ? 'input-error' : ''}
                placeholder="e.g. ELEC-004"
                aria-invalid={Boolean(errors.sku)}
                aria-describedby={errors.sku ? 'sku-error' : undefined}
              />
              {errors.sku && <span className="field-error" id="sku-error">{errors.sku}</span>}
              <span className="form-hint">Unique product identification code</span>
            </div>

            <div className="form-group">
              <label htmlFor="category">Category <span>*</span></label>
              <select
                id="category"
                value={formValues.category}
                onChange={handleChange('category')}
                className={errors.category ? 'input-error' : ''}
                aria-invalid={Boolean(errors.category)}
                aria-describedby={errors.category ? 'category-error' : undefined}
              >
                <option value="">Select category</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.category && (
                <span className="field-error" id="category-error">{errors.category}</span>
              )}
            </div>
          </div>
        </section>

        <div className="form-section-divider" />

        {/* Stock & Pricing */}
        <section className="form-section">
          <div className="form-section-heading">
            <div className="form-section-icon">📊</div>
            <div>
              <h2>Stock & Pricing</h2>
              <p>Set stock quantity and unit price.</p>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="quantity">Stock Quantity <span>*</span></label>
              <input
                id="quantity"
                type="number"
                min="0"
                step="1"
                value={formValues.quantity}
                onChange={handleChange('quantity')}
                className={errors.quantity ? 'input-error' : ''}
                placeholder="Enter quantity"
                aria-invalid={Boolean(errors.quantity)}
                aria-describedby={errors.quantity ? 'quantity-error' : undefined}
              />
              {errors.quantity && (
                <span className="field-error" id="quantity-error">{errors.quantity}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="price">Unit Price (₹) <span>*</span></label>
              <input
                id="price"
                type="number"
                min="0"
                step="0.01"
                value={formValues.price}
                onChange={handleChange('price')}
                className={errors.price ? 'input-error' : ''}
                placeholder="Enter price"
                aria-invalid={Boolean(errors.price)}
                aria-describedby={errors.price ? 'price-error' : undefined}
              />
              {errors.price && (
                <span className="field-error" id="price-error">{errors.price}</span>
              )}
            </div>
          </div>

          <div className="inventory-value-preview">
            <div>
              <span className="inventory-preview-label">Total Inventory Value</span>
              <p className="inventory-preview-description">
                Quantity × Unit Price
              </p>
            </div>
            <strong>{formatCurrency(totalValue)}</strong>
          </div>
        </section>

        {/* Actions */}
        <div className="form-actions form-actions-modern">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/products')}
          >
            Cancel
          </button>

          <button type="submit" className="btn btn-primary form-submit-btn" disabled={isSubmitting}>
            {isSubmitting
              ? 'Saving...'
              : isEditMode
                ? '✓ Save Changes'
                : '+ Add Product'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddEditProduct;
