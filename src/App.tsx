import { useState } from "react";
import type { Service, SelectedService } from "./types";
import { ServiceList } from "./components/ServiceList";
import { Summary } from "./components/Summary";
import "./App.css";

const SERVICES: Service[] = [
  { id: 1, title: "Дополнительный багаж", price: 1500 },
  { id: 2, title: "Выбор места", price: 700 },
  { id: 3, title: "Питание на борту", price: 1200 },
];

export default function App() {
  const [selectedServices, setSelectedServices] = useState<SelectedService[]>([]);

  const addService = (service: Service) => {
    setSelectedServices((prev) => {
      const existing = prev.find((s) => s.id === service.id);

      if (existing) {
        return prev.map((s) =>
          s.id === service.id
            ? { ...s, quantity: s.quantity + 1 }
            : s
        );
      }

      return [...prev, { ...service, quantity: 1 }];
    });
  };

  return (
    <div className="container">
      <h1>Дополнительные услуги</h1>

      <ServiceList services={SERVICES} onAdd={addService} />

      <Summary services={selectedServices} />
    </div>
  );
}
