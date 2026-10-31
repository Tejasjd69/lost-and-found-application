import { Link } from 'react-router-dom';
import './ItemCard.css';

function formatDate(dateStr) {
  try {
    return new Date(dateStr).toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

function ItemCard({ item, onDelete }) {
  const badgeClass = item.type === 'lost' ? 'item-card__badge--lost' : 'item-card__badge--found';

  return (
    <article className="item-card">
      <div className="item-card__photo-wrap">
        <img src={item.imageUrl} alt={item.itemName} className="item-card__photo" loading="lazy" />
        <span className={`item-card__badge ${badgeClass}`}>{item.type === 'lost' ? 'Lost' : 'Found'}</span>
      </div>

      <div className="item-card__body">
        <h3 className="item-card__title">{item.itemName}</h3>

        <div className="item-card__meta">
          <span>📍 {item.location}</span>
          <span>📅 {formatDate(item.date)}</span>
        </div>

        {item.description ? <p className="item-card__desc">{item.description}</p> : null}

        <div className="item-card__actions">
          <a className="btn btn--primary btn--sm" href={`tel:${item.contact}`}>
            Contact Person
          </a>
          <Link className="btn btn--ghost btn--sm" to={`/edit/${item._id}`}>
            Edit
          </Link>
          {onDelete ? (
            <button type="button" className="btn btn--danger-ghost btn--sm" onClick={() => onDelete(item)}>
              Delete
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default ItemCard;
