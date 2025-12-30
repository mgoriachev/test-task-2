export interface Service {
  id: number;
  title: string;
  price: number;
}

export interface SelectedService extends Service {
  quantity: number;
}
