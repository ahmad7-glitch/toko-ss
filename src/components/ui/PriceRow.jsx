export default function PriceRow({ service, price, className = '' }) {
  return (
    <div
      className={`notion-row flex justify-between items-center py-3 px-4 rounded-lg transition-colors ${className}`}
    >
      <span className="text-body-md text-on-surface">{service}</span>
      <span className="text-label-md text-primary font-medium whitespace-nowrap">
        {price}
      </span>
    </div>
  );
}
