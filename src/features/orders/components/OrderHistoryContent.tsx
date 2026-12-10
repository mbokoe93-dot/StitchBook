
import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';

import type { CatalogueCategory } from '../../catalogue/data/catalogueData';
import CustomButton from '../../../shared/components/CustomButton';
import SearchBar from '../../../shared/components/SearchBar';
import { styles } from '../styles/orderHistory.styles';
import { useAppData } from '@/shared/data/AppDataContext';

type OrderFilter = 'All orders' | 'Delivered' | 'Cancelled';

const ORDER_FILTERS: OrderFilter[] = [
  'All orders',
  'Delivered',
  'Cancelled',
];

function getCatalogueCategory(styleType: string): CatalogueCategory {
  const type = styleType.toLowerCase();

  if (type.includes('traditional')) return 'Traditional';
  if (type.includes('bridal')) return 'Bridal';
  if (type.includes('suit')) return 'Suit';
  if (type.includes('evening')) return 'Evening';
  if (type.includes('casual')) return 'Casual';

  return 'Occasion';
}

function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG', {
    maximumFractionDigits: 2,
  })}`;
}

export default function OrderHistoryContent(): React.JSX.Element {
  const { clientId } = useLocalSearchParams<{ clientId?: string }>();

  const { clients, orders, loading, error } = useAppData();

  const [activeFilter, setActiveFilter] =
    useState<OrderFilter>('All orders');

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const client = clients.find((item) => item.id === clientId);

  const clientOrders = clientId
    ? orders.filter((order) => order.clientId === clientId)
    : orders;

  const visibleOrders = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return clientOrders.filter((order) => {
      const matchesFilter =
        activeFilter === 'All orders' || order.status === activeFilter;

      const matchesQuery =
        order.styleName.toLowerCase().includes(query) ||
        order.styleType.toLowerCase().includes(query);

      return matchesFilter && matchesQuery;
    });
  }, [activeFilter, clientOrders, searchQuery]);

  const openNewOrder = () => {
    router.push({
      pathname: '/orders/new',
      params: clientId ? { clientId } : {},
    });
  };

  const openStyleEditor = (
    orderId: string,
    styleName: string,
    styleType: string,
  ) => {
    const order = clientOrders.find((item) => item.id === orderId);

    router.push({
      pathname: '/catalogue/new',
      params: {
        styleName,
        category: getCatalogueCategory(styleType),
        notes: order?.notes ?? '',
      },
    });
  };

  const openPaymentLink = (selectedClientId: string, orderId: string) => {
    router.push({
      pathname: '/payment-link',
      params: {
        clientId: selectedClientId,
        orderId,
      },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={17} color="#493B3A" />
          </TouchableOpacity>

          <View style={styles.headerTitle}>
            <Text style={styles.eyebrow}>CLIENT ORDERS</Text>
            <Text style={styles.title}>Order history</Text>
          </View>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setSearchOpen((open) => !open)}
            accessibilityRole="button"
            accessibilityLabel={searchOpen ? 'Hide search' : 'Search orders'}
          >
            <Ionicons
              name={searchOpen ? 'close' : 'search-outline'}
              size={17}
              color="#493B3A"
            />
          </TouchableOpacity>
        </View>

        {searchOpen ? (
          <View style={styles.searchBar}>
            <SearchBar
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search orders"
              showFilter={false}
            />
          </View>
        ) : null}

        {client ? (
          <View style={styles.clientSummary}>
            <View style={styles.clientAvatar}>
              <Text style={styles.clientInitials}>
                {client.initials}
              </Text>
            </View>

            <View style={styles.clientDetails}>
              <Text style={styles.clientName}>{client.name}</Text>
              <Text style={styles.clientSubtitle}>
                {clientOrders.length} total orders
              </Text>
            </View>

            <TouchableOpacity
              style={styles.profileButton}
              onPress={() => router.push('/clientsScreen')}
              accessibilityRole="button"
            >
              <Text style={styles.profileText}>Clients</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        <View style={styles.tabs}>
          {ORDER_FILTERS.map((filter) => {
            const active = activeFilter === filter;

            return (
              <TouchableOpacity
                key={filter}
                style={[styles.tab, active && styles.activeTab]}
                onPress={() => setActiveFilter(filter)}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
              >
                <Text
                  style={[styles.tabText, active && styles.activeTabText]}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {visibleOrders.length > 0 ? (
          <View style={styles.orderList}>
            {visibleOrders.map((order) => {
              const delivered = order.status === 'Delivered';

              const totalAmount = Number(order.totalAmount ?? 0);
              const amountPaid = Number(order.amountPaid ?? 0);

              const outstandingBalance = Math.max(
                0,
                totalAmount - amountPaid,
              );

              const hasPaymentDetails =
                order.totalAmount !== undefined &&
                order.totalAmount !== null;

              return (
                <View key={order.id}>
                  <TouchableOpacity
                    style={styles.orderCard}
                    onPress={() =>
                      openStyleEditor(
                        order.id,
                        order.styleName,
                        order.styleType,
                      )
                    }
                    accessibilityRole="button"
                    accessibilityLabel={`${order.styleName}, ${order.status}, ${order.deliveryDate}`}
                  >
                    <View
                      style={[
                        styles.statusIcon,
                        delivered
                          ? styles.deliveredIcon
                          : styles.cancelledIcon,
                      ]}
                    >
                      <Ionicons
                        name={delivered ? 'checkmark' : 'close'}
                        size={15}
                        color={delivered ? '#61745d' : '#887a73'}
                      />
                    </View>

                    <View style={styles.orderDetails}>
                      <Text style={styles.orderName} numberOfLines={1}>
                        {order.styleName}
                      </Text>

                      <Text style={styles.orderType}>
                        {order.styleType}
                      </Text>

                      <Text
                        style={[
                          styles.orderStatus,
                          !delivered && styles.cancelledStatus,
                        ]}
                      >
                        {order.status.toUpperCase()}
                      </Text>

                      <View
                        style={{
                          marginTop: 12,
                          padding: 11,
                          borderRadius: 12,
                          backgroundColor: '#F8F0EB',
                          width: '100%',
                        }}
                      >
                        <Text
                          style={{
                            fontSize: 9,
                            fontWeight: '700',
                            color: '#762433',
                            letterSpacing: 1,
                            marginBottom: 9,
                          }}
                        >
                          PAYMENT DETAILS
                        </Text>

                        {hasPaymentDetails ? (
                          <>
                            <View
                              style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                marginBottom: 7,
                              }}
                            >
                              <Text style={{ fontSize: 10, color: '#7d7069' }}>
                                Total amount
                              </Text>

                              <Text
                                style={{
                                  fontSize: 10,
                                  fontWeight: '600',
                                  color: '#493B3A',
                                }}
                              >
                                {formatNaira(totalAmount)}
                              </Text>
                            </View>

                            <View
                              style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                marginBottom: 7,
                              }}
                            >
                              <Text style={{ fontSize: 10, color: '#7d7069' }}>
                                Amount paid
                              </Text>

                              <Text
                                style={{
                                  fontSize: 10,
                                  fontWeight: '600',
                                  color: '#61745d',
                                }}
                              >
                                {formatNaira(amountPaid)}
                              </Text>
                            </View>

                            <View
                              style={{
                                height: 1,
                                backgroundColor: '#E7D9D0',
                                marginBottom: 8,
                              }}
                            />

                            <View
                              style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                              }}
                            >
                              <Text
                                style={{
                                  fontSize: 10,
                                  fontWeight: '700',
                                  color: '#493B3A',
                                }}
                              >
                                Outstanding balance
                              </Text>

                              <Text
                                style={{
                                  fontSize: 12,
                                  fontWeight: '700',
                                  color:
                                    outstandingBalance > 0
                                      ? '#762433'
                                      : '#61745d',
                                }}
                              >
                                {formatNaira(outstandingBalance)}
                              </Text>
                            </View>
                          </>
                        ) : (
                          <Text
                            style={{
                              fontSize: 10,
                              color: '#7d7069',
                            }}
                          >
                            Payment details have not been added to this order.
                          </Text>
                        )}
                      </View>
                    </View>

                    <View style={{ alignItems: 'flex-end' }}>
                      <Text style={styles.orderDate}>
                        {order.deliveryDate}
                      </Text>

                      <Ionicons
                        style={styles.orderChevron}
                        name="chevron-forward"
                        size={14}
                        color="#b4a49c"
                      />
                    </View>
                  </TouchableOpacity>

                  {hasPaymentDetails && outstandingBalance > 0 ? (
                    <TouchableOpacity
                      onPress={() => openPaymentLink(order.clientId, order.id)}
                      accessibilityRole="button"
                      style={{
                        marginTop: 8,
                        marginBottom: 14,
                        backgroundColor: '#762433',
                        paddingVertical: 12,
                        paddingHorizontal: 16,
                        borderRadius: 12,
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: 8,
                      }}
                    >
                      <Ionicons
                        name="wallet-outline"
                        size={17}
                        color="#FFFFFF"
                      />
                      <Text
                        style={{
                          color: '#FFFFFF',
                          fontSize: 12,
                          fontWeight: '700',
                        }}
                      >
                        Request Payment
                      </Text>
                    </TouchableOpacity>
                  ) : null}
                </View>
              );
            })}
          </View>
        ) : (
          <Text style={styles.emptyText}>
            {error
              ? `Could not load orders: ${error}`
              : loading
                ? 'Loading orders...'
                : 'No matching orders found.'}
          </Text>
        )}

        <CustomButton
          title="Create new order"
          icon="plus"
          onPress={openNewOrder}
          style={styles.createButton}
          textStyle={styles.createButtonText}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
