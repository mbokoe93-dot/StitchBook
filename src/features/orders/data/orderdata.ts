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
}

export interface NewOrderRecord {
  clientId: string;
  styleName: string;
  styleType: string;
  deliveryDate: string;
  fittings: number;
  notes: string;
  catalogueStyleId?: string;
}

export const ORDER_DATA: OrderRecord[] = [
  {
    id: '1',
    clientId: '1',
    styleName: 'Kente engagement dress',
    styleType: 'Traditional wear',
    status: 'Delivered',
    deliveryDate: '14 Jun 2024',
    fittings: 3,
    notes: '',
  },
  {
    id: '2',
    clientId: '1',
    styleName: 'Silk dinner gown',
    styleType: 'Evening wear',
    status: 'Delivered',
    deliveryDate: '02 Dec 2023',
    fittings: 2,
    notes: '',
  },
  {
    id: '3',
    clientId: '1',
    styleName: 'Garden reception dress',
    styleType: 'Occasion wear',
    status: 'Delivered',
    deliveryDate: '18 Mar 2023',
    fittings: 3,
    notes: '',
  },
  {
    id: '4',
    clientId: '1',
    styleName: 'Beaded birthday gown',
    styleType: 'Evening wear',
    status: 'Delivered',
    deliveryDate: '09 Aug 2022',
    fittings: 2,
    notes: '',
  },
  {
    id: '5',
    clientId: '1',
    styleName: 'Linen two-piece set',
    styleType: 'Casual',
    status: 'Cancelled',
    deliveryDate: '21 May 2022',
    fittings: 1,
    notes: '',
  },
  {
    id: '6',
    clientId: '1',
    styleName: 'Linen summer dress',
    styleType: 'Casual',
    status: 'Delivered',
    deliveryDate: '02 Mar 2022',
    fittings: 2,
    notes: '',
  },
];

export function getOrdersForClient(clientId: string): OrderRecord[] {
  return ORDER_DATA.filter((order) => order.clientId === clientId);
}

export function addOrderRecord(values: NewOrderRecord): OrderRecord {
  const nextId = String(
    ORDER_DATA.reduce(
      (largestId, order) => Math.max(largestId, Number(order.id) || 0),
      0,
    ) + 1,
  );
  const order: OrderRecord = {
    id: nextId,
    clientId: values.clientId,
    styleName: values.styleName.trim(),
    styleType: values.styleType,
    status: 'In progress',
    deliveryDate: values.deliveryDate.trim(),
    fittings: values.fittings,
    notes: values.notes.trim(),
    catalogueStyleId: values.catalogueStyleId,
  };

  ORDER_DATA.unshift(order);
  return order;
}
