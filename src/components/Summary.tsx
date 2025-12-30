import type { SelectedService } from "../types";

interface Props {
  services: SelectedService[];
}

export const Summary = ({ services }: Props) => {
  if (services.length === 0) return null;

  const total = services.reduce(
    (sum, s) => sum + s.price * s.quantity,
    0
  );

  return (
    <div className="summary">
      <h2>Итого</h2>

      <ul>
        {services.map((s) => (
          <li key={s.id}>
            {s.title}
            {s.quantity > 1 && ` (${s.quantity} шт.)`} —{" "}
            {s.price * s.quantity} ₽
          </li>
        ))}
      </ul>

      <div className="total">
        Общая сумма: <strong>{total} ₽</strong>
      </div>

      <button className="checkout">
        Оформить заказ
      </button>
    </div>
  );
};
