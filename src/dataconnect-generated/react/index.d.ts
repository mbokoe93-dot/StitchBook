import { CreateUserData, UpdateUserData, DeleteUserData, GetUserData, ListUsersData, CreateMeasurementData, UpdateMeasurementData, DeleteMeasurementData, GetMeasurementData, ListMeasurementsData, CreateProductData, UpdateProductData, DeleteProductData, GetProductData, ListProductsData, CreateOrderData, UpdateOrderData, DeleteOrderData, GetOrderData, ListOrdersData, CreateMessageData, UpdateMessageData, DeleteMessageData, GetMessageData, ListMessagesData } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateUser(options?: useDataConnectMutationOptions<CreateUserData, FirebaseError, void>): UseDataConnectMutationResult<CreateUserData, undefined>;
export function useCreateUser(dc: DataConnect, options?: useDataConnectMutationOptions<CreateUserData, FirebaseError, void>): UseDataConnectMutationResult<CreateUserData, undefined>;

export function useUpdateUser(options?: useDataConnectMutationOptions<UpdateUserData, FirebaseError, void>): UseDataConnectMutationResult<UpdateUserData, undefined>;
export function useUpdateUser(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateUserData, FirebaseError, void>): UseDataConnectMutationResult<UpdateUserData, undefined>;

export function useDeleteUser(options?: useDataConnectMutationOptions<DeleteUserData, FirebaseError, void>): UseDataConnectMutationResult<DeleteUserData, undefined>;
export function useDeleteUser(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteUserData, FirebaseError, void>): UseDataConnectMutationResult<DeleteUserData, undefined>;

export function useGetUser(options?: useDataConnectQueryOptions<GetUserData>): UseDataConnectQueryResult<GetUserData, undefined>;
export function useGetUser(dc: DataConnect, options?: useDataConnectQueryOptions<GetUserData>): UseDataConnectQueryResult<GetUserData, undefined>;

export function useListUsers(options?: useDataConnectQueryOptions<ListUsersData>): UseDataConnectQueryResult<ListUsersData, undefined>;
export function useListUsers(dc: DataConnect, options?: useDataConnectQueryOptions<ListUsersData>): UseDataConnectQueryResult<ListUsersData, undefined>;

export function useCreateMeasurement(options?: useDataConnectMutationOptions<CreateMeasurementData, FirebaseError, void>): UseDataConnectMutationResult<CreateMeasurementData, undefined>;
export function useCreateMeasurement(dc: DataConnect, options?: useDataConnectMutationOptions<CreateMeasurementData, FirebaseError, void>): UseDataConnectMutationResult<CreateMeasurementData, undefined>;

export function useUpdateMeasurement(options?: useDataConnectMutationOptions<UpdateMeasurementData, FirebaseError, void>): UseDataConnectMutationResult<UpdateMeasurementData, undefined>;
export function useUpdateMeasurement(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateMeasurementData, FirebaseError, void>): UseDataConnectMutationResult<UpdateMeasurementData, undefined>;

export function useDeleteMeasurement(options?: useDataConnectMutationOptions<DeleteMeasurementData, FirebaseError, void>): UseDataConnectMutationResult<DeleteMeasurementData, undefined>;
export function useDeleteMeasurement(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteMeasurementData, FirebaseError, void>): UseDataConnectMutationResult<DeleteMeasurementData, undefined>;

export function useGetMeasurement(options?: useDataConnectQueryOptions<GetMeasurementData>): UseDataConnectQueryResult<GetMeasurementData, undefined>;
export function useGetMeasurement(dc: DataConnect, options?: useDataConnectQueryOptions<GetMeasurementData>): UseDataConnectQueryResult<GetMeasurementData, undefined>;

export function useListMeasurements(options?: useDataConnectQueryOptions<ListMeasurementsData>): UseDataConnectQueryResult<ListMeasurementsData, undefined>;
export function useListMeasurements(dc: DataConnect, options?: useDataConnectQueryOptions<ListMeasurementsData>): UseDataConnectQueryResult<ListMeasurementsData, undefined>;

export function useCreateProduct(options?: useDataConnectMutationOptions<CreateProductData, FirebaseError, void>): UseDataConnectMutationResult<CreateProductData, undefined>;
export function useCreateProduct(dc: DataConnect, options?: useDataConnectMutationOptions<CreateProductData, FirebaseError, void>): UseDataConnectMutationResult<CreateProductData, undefined>;

export function useUpdateProduct(options?: useDataConnectMutationOptions<UpdateProductData, FirebaseError, void>): UseDataConnectMutationResult<UpdateProductData, undefined>;
export function useUpdateProduct(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateProductData, FirebaseError, void>): UseDataConnectMutationResult<UpdateProductData, undefined>;

export function useDeleteProduct(options?: useDataConnectMutationOptions<DeleteProductData, FirebaseError, void>): UseDataConnectMutationResult<DeleteProductData, undefined>;
export function useDeleteProduct(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteProductData, FirebaseError, void>): UseDataConnectMutationResult<DeleteProductData, undefined>;

export function useGetProduct(options?: useDataConnectQueryOptions<GetProductData>): UseDataConnectQueryResult<GetProductData, undefined>;
export function useGetProduct(dc: DataConnect, options?: useDataConnectQueryOptions<GetProductData>): UseDataConnectQueryResult<GetProductData, undefined>;

export function useListProducts(options?: useDataConnectQueryOptions<ListProductsData>): UseDataConnectQueryResult<ListProductsData, undefined>;
export function useListProducts(dc: DataConnect, options?: useDataConnectQueryOptions<ListProductsData>): UseDataConnectQueryResult<ListProductsData, undefined>;

export function useCreateOrder(options?: useDataConnectMutationOptions<CreateOrderData, FirebaseError, void>): UseDataConnectMutationResult<CreateOrderData, undefined>;
export function useCreateOrder(dc: DataConnect, options?: useDataConnectMutationOptions<CreateOrderData, FirebaseError, void>): UseDataConnectMutationResult<CreateOrderData, undefined>;

export function useUpdateOrder(options?: useDataConnectMutationOptions<UpdateOrderData, FirebaseError, void>): UseDataConnectMutationResult<UpdateOrderData, undefined>;
export function useUpdateOrder(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateOrderData, FirebaseError, void>): UseDataConnectMutationResult<UpdateOrderData, undefined>;

export function useDeleteOrder(options?: useDataConnectMutationOptions<DeleteOrderData, FirebaseError, void>): UseDataConnectMutationResult<DeleteOrderData, undefined>;
export function useDeleteOrder(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteOrderData, FirebaseError, void>): UseDataConnectMutationResult<DeleteOrderData, undefined>;

export function useGetOrder(options?: useDataConnectQueryOptions<GetOrderData>): UseDataConnectQueryResult<GetOrderData, undefined>;
export function useGetOrder(dc: DataConnect, options?: useDataConnectQueryOptions<GetOrderData>): UseDataConnectQueryResult<GetOrderData, undefined>;

export function useListOrders(options?: useDataConnectQueryOptions<ListOrdersData>): UseDataConnectQueryResult<ListOrdersData, undefined>;
export function useListOrders(dc: DataConnect, options?: useDataConnectQueryOptions<ListOrdersData>): UseDataConnectQueryResult<ListOrdersData, undefined>;

export function useCreateMessage(options?: useDataConnectMutationOptions<CreateMessageData, FirebaseError, void>): UseDataConnectMutationResult<CreateMessageData, undefined>;
export function useCreateMessage(dc: DataConnect, options?: useDataConnectMutationOptions<CreateMessageData, FirebaseError, void>): UseDataConnectMutationResult<CreateMessageData, undefined>;

export function useUpdateMessage(options?: useDataConnectMutationOptions<UpdateMessageData, FirebaseError, void>): UseDataConnectMutationResult<UpdateMessageData, undefined>;
export function useUpdateMessage(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateMessageData, FirebaseError, void>): UseDataConnectMutationResult<UpdateMessageData, undefined>;

export function useDeleteMessage(options?: useDataConnectMutationOptions<DeleteMessageData, FirebaseError, void>): UseDataConnectMutationResult<DeleteMessageData, undefined>;
export function useDeleteMessage(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteMessageData, FirebaseError, void>): UseDataConnectMutationResult<DeleteMessageData, undefined>;

export function useGetMessage(options?: useDataConnectQueryOptions<GetMessageData>): UseDataConnectQueryResult<GetMessageData, undefined>;
export function useGetMessage(dc: DataConnect, options?: useDataConnectQueryOptions<GetMessageData>): UseDataConnectQueryResult<GetMessageData, undefined>;

export function useListMessages(options?: useDataConnectQueryOptions<ListMessagesData>): UseDataConnectQueryResult<ListMessagesData, undefined>;
export function useListMessages(dc: DataConnect, options?: useDataConnectQueryOptions<ListMessagesData>): UseDataConnectQueryResult<ListMessagesData, undefined>;
