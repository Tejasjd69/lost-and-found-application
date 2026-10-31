import { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { createItem, updateItem, getItemById } from '../services/api';
import './PostItem.css';

const MAX_IMAGE_MB = 5;

const emptyForm = {
  type: 'lost',
  itemName: '',
  description: '',
  location: '',
  date: '',
  contact: '',
};

function PostItem() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const isEditMode = Boolean(id);

  const [form, setForm] = useState({
    ...emptyForm,
    type: searchParams.get('type') === 'found' ? 'found' : 'lost',
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [existingImageUrl, setExistingImageUrl] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [loadingItem, setLoadingItem] = useState(isEditMode);
  const [successMessage, setSuccessMessage] = useState('');
  const [submitError, setSubmitError] = useState('');

  // Load existing item when editing
  useEffect(() => {
    if (!isEditMode) return;

    let cancelled = false;
    async function load() {
      try {
        const result = await getItemById(id);
        if (cancelled) return;
        const item = result.data;
        setForm({
          type: item.type,
          itemName: item.itemName,
          description: item.description || '',
          location: item.location,
          date: item.date ? item.date.substring(0, 10) : '',
          contact: item.contact,
        });
        setExistingImageUrl(item.imageUrl);
      } catch (err) {
        if (!cancelled) setSubmitError(err.message || 'Could not load this item.');
      } finally {
        if (!cancelled) setLoadingItem(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [id, isEditMode]);

  function updateField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleImageChange(e) {
    const file = e.target.files?.[0];
    setErrors((prev) => ({ ...prev, image: undefined }));

    if (!file) {
      setImageFile(null);
      setImagePreview('');
      return;
    }

    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, image: 'Please upload a valid image file.' }));
      e.target.value = '';
      return;
    }
    if (file.size > MAX_IMAGE_MB * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, image: `Image must be smaller than ${MAX_IMAGE_MB}MB.` }));
      e.target.value = '';
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  }

  function validate() {
    const next = {};
    if (!form.itemName.trim()) next.itemName = 'Please enter the item name.';
    if (!form.location.trim()) next.location = 'Please enter a location.';
    if (!form.date) next.date = 'Please enter a date.';
    if (!form.contact.trim()) next.contact = 'Please enter contact information.';
    if (!isEditMode && !imageFile) next.image = 'Please upload a photo.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitError('');
    setSuccessMessage('');

    if (!validate()) return;

    const formData = new FormData();
    formData.append('type', form.type);
    formData.append('itemName', form.itemName.trim());
    formData.append('description', form.description.trim());
    formData.append('location', form.location.trim());
    formData.append('date', form.date);
    formData.append('contact', form.contact.trim());
    if (imageFile) formData.append('image', imageFile);

    setSubmitting(true);
    try {
      if (isEditMode) {
        await updateItem(id, formData);
        setSuccessMessage('Item updated successfully!');
        setTimeout(() => navigate(form.type === 'lost' ? '/lost' : '/found'), 900);
      } else {
        await createItem(formData);
        setSuccessMessage('Item posted successfully!');
        setForm({ ...emptyForm, type: form.type });
        setImageFile(null);
        setImagePreview('');
        setTimeout(() => navigate(form.type === 'lost' ? '/lost' : '/found'), 900);
      }
    } catch (err) {
      setSubmitError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  if (loadingItem) {
    return (
      <div className="page">
        <div className="container state-message">
          <span className="spinner" aria-hidden="true" /> Loading item...
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container container--narrow">
        <div className="page-header">
          <h1>{isEditMode ? 'Edit Item' : 'Post an Item'}</h1>
          <p>{isEditMode ? 'Update the details below.' : 'Fill in the details so other students can recognize it.'}</p>
        </div>

        {successMessage ? <div className="alert alert--success">{successMessage}</div> : null}
        {submitError ? <div className="alert alert--error">{submitError}</div> : null}

        <form className="card post-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label>Is this item lost or found?</label>
            <div className="post-form__type-toggle">
              <label className="post-form__radio">
                <input
                  type="radio"
                  name="type"
                  value="lost"
                  checked={form.type === 'lost'}
                  onChange={() => updateField('type', 'lost')}
                />
                Lost
              </label>
              <label className="post-form__radio">
                <input
                  type="radio"
                  name="type"
                  value="found"
                  checked={form.type === 'found'}
                  onChange={() => updateField('type', 'found')}
                />
                Found
              </label>
            </div>
          </div>

          <div className={`field${errors.itemName ? ' has-error' : ''}`}>
            <label htmlFor="itemName">Item Name *</label>
            <input
              id="itemName"
              type="text"
              value={form.itemName}
              onChange={(e) => updateField('itemName', e.target.value)}
              placeholder="e.g. Black Wallet"
            />
            {errors.itemName ? <span className="field-error">{errors.itemName}</span> : null}
          </div>

          <div className={`field${errors.image ? ' has-error' : ''}`}>
            <label htmlFor="image">Upload Photo {isEditMode ? '' : '*'}</label>
            <input id="image" type="file" accept="image/*" onChange={handleImageChange} />
            {isEditMode ? <span className="hint">Leave empty to keep the current photo.</span> : null}
            {errors.image ? <span className="field-error">{errors.image}</span> : null}
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" className="post-form__preview" />
            ) : existingImageUrl ? (
              <img src={existingImageUrl} alt="Current" className="post-form__preview" />
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={form.description}
              onChange={(e) => updateField('description', e.target.value)}
              placeholder="Any details that help identify the item"
            />
          </div>

          <div className={`field${errors.location ? ' has-error' : ''}`}>
            <label htmlFor="location">Location *</label>
            <input
              id="location"
              type="text"
              value={form.location}
              onChange={(e) => updateField('location', e.target.value)}
              placeholder="e.g. College Library"
            />
            {errors.location ? <span className="field-error">{errors.location}</span> : null}
          </div>

          <div className={`field${errors.date ? ' has-error' : ''}`}>
            <label htmlFor="date">Date *</label>
            <input id="date" type="date" value={form.date} onChange={(e) => updateField('date', e.target.value)} />
            {errors.date ? <span className="field-error">{errors.date}</span> : null}
          </div>

          <div className={`field${errors.contact ? ' has-error' : ''}`}>
            <label htmlFor="contact">Contact Information *</label>
            <input
              id="contact"
              type="tel"
              value={form.contact}
              onChange={(e) => updateField('contact', e.target.value)}
              placeholder="Phone number"
            />
            {errors.contact ? <span className="field-error">{errors.contact}</span> : null}
          </div>

          <button type="submit" className="btn btn--primary btn--block" disabled={submitting}>
            {submitting ? 'Posting...' : isEditMode ? 'Save Changes' : 'Post Item'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default PostItem;
