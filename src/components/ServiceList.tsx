import type { Service } from "../types";
import { ServiceItem } from "./ServiceItem";

interface Props {
  services: Service[];
  onAdd: (service: Service) => void;
}

export const ServiceList = ({ services, onAdd }: Props) => (
  <div className="list">
    {services.map((service) => (
      <ServiceItem
        key={service.id}
        service={service}
        onAdd={onAdd}
      />
    ))}
  </div>
);
