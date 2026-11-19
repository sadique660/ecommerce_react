import React, { useState } from 'react';
import './ProductVariants.css';

const emptyVariant = { label: '', price: '', discountPrice: '', countInStock: '' };

const ProductVariants = ({ variants = [], onChange }) => {
  const [draft, setDraft] = useState(emptyVariant);

  const updateDraft = (event) => {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
  };

  const addVariant = () => {
    if (!draft.label.trim() || draft.price === '' || draft.countInStock === '') return;
    onChange([
      ...variants,
      {
        label: draft.label.trim(),
        isDefault: variants.length === 0,
        price: Number(draft.price),
        discountPrice: Number(draft.discountPrice) || 0,
        countInStock: Number(draft.countInStock),
      },
    ]);
    setDraft(emptyVariant);
  };

  const removeVariant = (indexToRemove) => {
    const remaining = variants.filter((_, index) => index !== indexToRemove);
    if (variants[indexToRemove]?.isDefault && remaining.length) remaining[0] = { ...remaining[0], isDefault: true };
    onChange(remaining);
  };

  const setDefault = (indexToSet) => onChange(variants.map((variant, index) => ({ ...variant, isDefault: index === indexToSet })));

  return (
    <section className="product-variant-editor">
      <div className="product-variant-heading">
        <div>
          <h6>PRODUCT OPTIONS</h6>
          <p>Add each sellable configuration with its own price and stock.</p>
        </div>
      </div>

      <div className="product-variant-fields">
        <label>
          Option name
          <input name="label" value={draft.label} onChange={updateDraft} placeholder="e.g. 8GB RAM / 128GB" />
        </label>
        <label>
          Regular price
          <input name="price" type="number" min="0" value={draft.price} onChange={updateDraft} placeholder="0.00" />
        </label>
        <label>
          Sale price
          <input name="discountPrice" type="number" min="0" value={draft.discountPrice} onChange={updateDraft} placeholder="Optional" />
        </label>
        <label>
          Stock
          <input name="countInStock" type="number" min="0" value={draft.countInStock} onChange={updateDraft} placeholder="0" />
        </label>
        <button type="button" className="btn btn-outline-success product-variant-add" onClick={addVariant}>Add option</button>
      </div>

      {variants.length > 0 && (
        <div className="table-responsive product-variant-list">
          <table className="table table-sm align-middle mb-0">
            <thead>
              <tr><th>Default</th><th>Option</th><th>Regular price</th><th>Sale price</th><th>Stock</th><th aria-label="Actions" /></tr>
            </thead>
            <tbody>
              {variants.map((variant, index) => (
                <tr key={variant._id || `${variant.label}-${index}`}>
                  <td><input type="radio" name="defaultProductVariant" checked={Boolean(variant.isDefault) || (!variants.some((item) => item.isDefault) && index === 0)} onChange={() => setDefault(index)} aria-label={`Set ${variant.label} as default`} /></td>
                  <td>{variant.label}</td>
                  <td>₹{variant.price}</td>
                  <td>{Number(variant.discountPrice) > 0 ? `₹${variant.discountPrice}` : '—'}</td>
                  <td>{variant.countInStock}</td>
                  <td><button type="button" className="btn btn-sm btn-outline-danger" onClick={() => removeVariant(index)}>Remove</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default ProductVariants;
