import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface CreateMeasurementData {
  measurement_insert: Measurement_Key;
}

export interface CreateMessageData {
  message_insert: Message_Key;
}

export interface CreateOrderData {
  order_insert: Order_Key;
}

export interface CreateProductData {
  product_insert: Product_Key;
}

export interface CreateUserData {
  user_insert: User_Key;
}

export interface DeleteMeasurementData {
  measurement_delete?: Measurement_Key | null;
}

export interface DeleteMessageData {
  message_delete?: Message_Key | null;
}

export interface DeleteOrderData {
  order_delete?: Order_Key | null;
}

export interface DeleteProductData {
  product_delete?: Product_Key | null;
}

export interface DeleteUserData {
  user_delete?: User_Key | null;
}

export interface GetMeasurementData {
  measurement?: {
    chest: number;
    waist: number;
    notes?: string | null;
  };
}

export interface GetMessageData {
  message?: {
    content: string;
    timestamp: TimestampString;
  };
}

export interface GetOrderData {
  order?: {
    status: string;
    totalAmount: number;
  };
}

export interface GetProductData {
  product?: {
    name: string;
    price: number;
    category: string;
  };
}

export interface GetUserData {
  user?: {
    email: string;
    name: string;
    role: string;
  };
}

export interface ListMeasurementsData {
  measurements: ({
    id: UUIDString;
    chest: number;
    waist: number;
  } & Measurement_Key)[];
}

export interface ListMessagesData {
  messages: ({
    content: string;
    senderId: UUIDString;
  })[];
}

export interface ListOrdersData {
  orders: ({
    id: UUIDString;
    status: string;
    createdAt?: TimestampString | null;
  } & Order_Key)[];
}

export interface ListProductsData {
  products: ({
    name: string;
    price: number;
  })[];
}

export interface ListUsersData {
  users: ({
    email: string;
    name: string;
  })[];
}

export interface Measurement_Key {
  id: UUIDString;
  __typename?: 'Measurement_Key';
}

export interface Message_Key {
  id: UUIDString;
  __typename?: 'Message_Key';
}

export interface Order_Key {
  id: UUIDString;
  __typename?: 'Order_Key';
}

export interface Product_Key {
  id: UUIDString;
  __typename?: 'Product_Key';
}

export interface UpdateMeasurementData {
  measurement_update?: Measurement_Key | null;
}

export interface UpdateMessageData {
  message_update?: Message_Key | null;
}

export interface UpdateOrderData {
  order_update?: Order_Key | null;
}

export interface UpdateProductData {
  product_update?: Product_Key | null;
}

export interface UpdateUserData {
  user_update?: User_Key | null;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateUserData, undefined>;
  operationName: string;
}
export const createUserRef: CreateUserRef;

export function createUser(): MutationPromise<CreateUserData, undefined>;
export function createUser(dc: DataConnect): MutationPromise<CreateUserData, undefined>;

interface UpdateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdateUserData, undefined>;
  operationName: string;
}
export const updateUserRef: UpdateUserRef;

export function updateUser(): MutationPromise<UpdateUserData, undefined>;
export function updateUser(dc: DataConnect): MutationPromise<UpdateUserData, undefined>;

interface DeleteUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteUserData, undefined>;
  operationName: string;
}
export const deleteUserRef: DeleteUserRef;

export function deleteUser(): MutationPromise<DeleteUserData, undefined>;
export function deleteUser(dc: DataConnect): MutationPromise<DeleteUserData, undefined>;

interface GetUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetUserData, undefined>;
  operationName: string;
}
export const getUserRef: GetUserRef;

export function getUser(options?: ExecuteQueryOptions): QueryPromise<GetUserData, undefined>;
export function getUser(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetUserData, undefined>;

interface ListUsersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListUsersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListUsersData, undefined>;
  operationName: string;
}
export const listUsersRef: ListUsersRef;

export function listUsers(options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;
export function listUsers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;

interface CreateMeasurementRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateMeasurementData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateMeasurementData, undefined>;
  operationName: string;
}
export const createMeasurementRef: CreateMeasurementRef;

export function createMeasurement(): MutationPromise<CreateMeasurementData, undefined>;
export function createMeasurement(dc: DataConnect): MutationPromise<CreateMeasurementData, undefined>;

interface UpdateMeasurementRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateMeasurementData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdateMeasurementData, undefined>;
  operationName: string;
}
export const updateMeasurementRef: UpdateMeasurementRef;

export function updateMeasurement(): MutationPromise<UpdateMeasurementData, undefined>;
export function updateMeasurement(dc: DataConnect): MutationPromise<UpdateMeasurementData, undefined>;

interface DeleteMeasurementRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteMeasurementData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteMeasurementData, undefined>;
  operationName: string;
}
export const deleteMeasurementRef: DeleteMeasurementRef;

export function deleteMeasurement(): MutationPromise<DeleteMeasurementData, undefined>;
export function deleteMeasurement(dc: DataConnect): MutationPromise<DeleteMeasurementData, undefined>;

interface GetMeasurementRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetMeasurementData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetMeasurementData, undefined>;
  operationName: string;
}
export const getMeasurementRef: GetMeasurementRef;

export function getMeasurement(options?: ExecuteQueryOptions): QueryPromise<GetMeasurementData, undefined>;
export function getMeasurement(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetMeasurementData, undefined>;

interface ListMeasurementsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMeasurementsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListMeasurementsData, undefined>;
  operationName: string;
}
export const listMeasurementsRef: ListMeasurementsRef;

export function listMeasurements(options?: ExecuteQueryOptions): QueryPromise<ListMeasurementsData, undefined>;
export function listMeasurements(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMeasurementsData, undefined>;

interface CreateProductRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateProductData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateProductData, undefined>;
  operationName: string;
}
export const createProductRef: CreateProductRef;

export function createProduct(): MutationPromise<CreateProductData, undefined>;
export function createProduct(dc: DataConnect): MutationPromise<CreateProductData, undefined>;

interface UpdateProductRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateProductData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdateProductData, undefined>;
  operationName: string;
}
export const updateProductRef: UpdateProductRef;

export function updateProduct(): MutationPromise<UpdateProductData, undefined>;
export function updateProduct(dc: DataConnect): MutationPromise<UpdateProductData, undefined>;

interface DeleteProductRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteProductData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteProductData, undefined>;
  operationName: string;
}
export const deleteProductRef: DeleteProductRef;

export function deleteProduct(): MutationPromise<DeleteProductData, undefined>;
export function deleteProduct(dc: DataConnect): MutationPromise<DeleteProductData, undefined>;

interface GetProductRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetProductData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetProductData, undefined>;
  operationName: string;
}
export const getProductRef: GetProductRef;

export function getProduct(options?: ExecuteQueryOptions): QueryPromise<GetProductData, undefined>;
export function getProduct(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetProductData, undefined>;

interface ListProductsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListProductsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListProductsData, undefined>;
  operationName: string;
}
export const listProductsRef: ListProductsRef;

export function listProducts(options?: ExecuteQueryOptions): QueryPromise<ListProductsData, undefined>;
export function listProducts(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListProductsData, undefined>;

interface CreateOrderRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateOrderData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateOrderData, undefined>;
  operationName: string;
}
export const createOrderRef: CreateOrderRef;

export function createOrder(): MutationPromise<CreateOrderData, undefined>;
export function createOrder(dc: DataConnect): MutationPromise<CreateOrderData, undefined>;

interface UpdateOrderRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateOrderData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdateOrderData, undefined>;
  operationName: string;
}
export const updateOrderRef: UpdateOrderRef;

export function updateOrder(): MutationPromise<UpdateOrderData, undefined>;
export function updateOrder(dc: DataConnect): MutationPromise<UpdateOrderData, undefined>;

interface DeleteOrderRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteOrderData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteOrderData, undefined>;
  operationName: string;
}
export const deleteOrderRef: DeleteOrderRef;

export function deleteOrder(): MutationPromise<DeleteOrderData, undefined>;
export function deleteOrder(dc: DataConnect): MutationPromise<DeleteOrderData, undefined>;

interface GetOrderRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetOrderData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetOrderData, undefined>;
  operationName: string;
}
export const getOrderRef: GetOrderRef;

export function getOrder(options?: ExecuteQueryOptions): QueryPromise<GetOrderData, undefined>;
export function getOrder(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetOrderData, undefined>;

interface ListOrdersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListOrdersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListOrdersData, undefined>;
  operationName: string;
}
export const listOrdersRef: ListOrdersRef;

export function listOrders(options?: ExecuteQueryOptions): QueryPromise<ListOrdersData, undefined>;
export function listOrders(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListOrdersData, undefined>;

interface CreateMessageRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateMessageData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateMessageData, undefined>;
  operationName: string;
}
export const createMessageRef: CreateMessageRef;

export function createMessage(): MutationPromise<CreateMessageData, undefined>;
export function createMessage(dc: DataConnect): MutationPromise<CreateMessageData, undefined>;

interface UpdateMessageRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateMessageData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdateMessageData, undefined>;
  operationName: string;
}
export const updateMessageRef: UpdateMessageRef;

export function updateMessage(): MutationPromise<UpdateMessageData, undefined>;
export function updateMessage(dc: DataConnect): MutationPromise<UpdateMessageData, undefined>;

interface DeleteMessageRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteMessageData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteMessageData, undefined>;
  operationName: string;
}
export const deleteMessageRef: DeleteMessageRef;

export function deleteMessage(): MutationPromise<DeleteMessageData, undefined>;
export function deleteMessage(dc: DataConnect): MutationPromise<DeleteMessageData, undefined>;

interface GetMessageRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetMessageData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetMessageData, undefined>;
  operationName: string;
}
export const getMessageRef: GetMessageRef;

export function getMessage(options?: ExecuteQueryOptions): QueryPromise<GetMessageData, undefined>;
export function getMessage(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetMessageData, undefined>;

interface ListMessagesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMessagesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListMessagesData, undefined>;
  operationName: string;
}
export const listMessagesRef: ListMessagesRef;

export function listMessages(options?: ExecuteQueryOptions): QueryPromise<ListMessagesData, undefined>;
export function listMessages(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMessagesData, undefined>;

