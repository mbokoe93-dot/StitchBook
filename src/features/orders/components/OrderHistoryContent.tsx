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

import { CLIENTS_DATA } from '../../clients/data/data';
import type { CatalogueCategory } from '../../catalogue/data/catalogueData';
import CustomButton from '../../../shared/components/CustomButton';
import SearchBar from '../../../shared/components/SearchBar';
import { getOrdersForClient } from '../data/orderdata';
import { styles } from '../styles/orderHistory.styles';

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

export default function OrderHistoryContent(): React.JSX.Element {
  const { clientId } = useLocalSearchParams<{ clientId?: string }>();
  const [activeFilter, setActiveFilter] = useState<OrderFilter>('All orders');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const client =
    CLIENTS_DATA.find((item) => item.id === clientId) ?? CLIENTS_DATA[0];
  const clientOrders = getOrdersForClient(client.id);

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
      params: { clientId: client.id },
    });
  };

  const openStyleEditor = (orderId: string, styleName: string, styleType: string) => {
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

        <View style={styles.clientSummary}>
          <View style={styles.clientAvatar}>
            <Text style={styles.clientInitials}>{client.initials}</Text>
          </View>
          <View style={styles.clientDetails}>
            <Text style={styles.clientName}>{client.name}</Text>
            <Text style={styles.clientSubtitle}>
              {clientOrders.length} total orders · Client since 2022
            </Text>
          </View>
          <TouchableOpacity
            style={styles.profileButton}
            onPress={() => router.push('/clientsScreen')}
            accessibilityRole="button"
          >
            <Text style={styles.profileText}>Profile</Text>
          </TouchableOpacity>
        </View>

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
                <Text style={[styles.tabText, active && styles.activeTabText]}>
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
              const status = order.status;
              return (
                <TouchableOpacity
                  key={order.id}
                  style={styles.orderCard}
                  onPress={() =>
                    openStyleEditor(order.id, order.styleName, order.styleType)
                  }
                  accessibilityRole="button"
                  accessibilityLabel={`${order.styleName}, ${status}, ${order.deliveryDate}`}
                >
                  <View
                    style={[
                      styles.statusIcon,
                      delivered ? styles.deliveredIcon : styles.cancelledIcon,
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
                    <Text style={styles.orderType}>{order.styleType}</Text>
                    <Text
                      style={[
                        styles.orderStatus,
                        !delivered && styles.cancelledStatus,
                      ]}
                    >
                      {order.status.toUpperCase()}
                    </Text>
                  </View>

                  <Text style={styles.orderDate}>{order.deliveryDate}</Text>
                  <Ionicons
                    style={styles.orderChevron}
                    name="chevron-forward"
                    size={14}
                    color="#b4a49c"
                  />
                </TouchableOpacity>
              );
            })}
          </View>
        ) : (
          <Text style={styles.emptyText}>No matching orders found.</Text>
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
