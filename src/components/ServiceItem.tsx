import type { Service } from "../types";

interface Props {
  service: Service;
  onAdd: (service: Service) => void;
}

export const ServiceItem = ({ service, onAdd }: Props) => (
  <div className="card">
    <div>
      <div className="title">{service.title}</div>
      <div className="price">{service.price} ₽</div>
    </div>

    <button onClick={() => onAdd(service)}>
      Добавить
    </button>
  </div>
);
