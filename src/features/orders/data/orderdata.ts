
export type OrderStatus = 'Delivered' | 'Cancelled' | 'In progress';

export interface OrderRecord {
  id: string;
  clientId: string;
  styleName: string;
  styleType: string;
  status: OrderStatus;
  deliveryDate: string;
  fittings: number;
  notes: string;
  catalogueStyleId?: string;

  // Optional for compatibility with older orders already saved in Firestore.
  totalAmount?: number;
  amountPaid?: number;
}

export interface NewOrderRecord {
  clientId: string;
  styleName: string;
  styleType: string;
  deliveryDate: string;
  fittings: number;
  notes: string;
  catalogueStyleId?: string;
  totalAmount: number;
  amountPaid: number;
}
