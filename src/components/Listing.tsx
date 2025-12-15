import { ListingItem } from "../types";

interface Props {
  items: ListingItem[];
}

const Listing = ({ items }: Props) => {
  const formatPrice = (price: string, currency: string) => {
    const value = Number(price).toFixed(2);

    if (currency === "USD") return `$${value}`;
    if (currency === "EUR") return `€${value}`;
    return `${value} ${currency}`;
  };

  const getLevel = (quantity: number) => {
    if (quantity <= 10) return "level-low";
    if (quantity <= 20) return "level-medium";
    return "level-high";
  };

  return (
    <div className="item-list">
      {items
        .filter(item => item.MainImage && item.MainImage.url_570xN)
        .map(item => (
          <div className="item" key={item.listing_id}>
            <div className="item-image">
              <a href={item.url}>
                <img
                  src={item.MainImage!.url_570xN}
                  alt={item.title}
                />
              </a>
            </div>

            <div className="item-details">
              <p className="item-title">
                {item.title.length > 50
                  ? item.title.slice(0, 50) + "…"
                  : item.title}
              </p>

              <p className="item-price">
                {formatPrice(item.price, item.currency_code)}
              </p>

              <p className={`item-quantity ${getLevel(item.quantity)}`}>
                {item.quantity} left
              </p>
            </div>
          </div>
        ))}
    </div>
  );
};

export default Listing;
