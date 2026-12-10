
import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import SearchBar from "@/shared/components/SearchBar";
import OrderSummaryCard from "../components/OrderSummaryCard";
import QuickActionCard from "../components/QuickActionCard";

import BottomNav, { TabName } from "@/shared/components/BottomNav";
import ClientsScreen from "@/features/clients/screens/ClientsScreen";
import StaticBar from "@/shared/components/StaticBar";

import { styles } from "../styles/home.styles";
import { useAppData } from "@/shared/data/AppDataContext";

export default function HomeScreen(): React.JSX.Element {
  const { profile, clients, orders, loading, error } = useAppData();
  const { tab } = useLocalSearchParams<{ tab?: TabName }>();

  const [currentTab, setCurrentTab] = useState<TabName>(
    tab === "Clients" ? "Clients" : "Home"
  );

  const [searchQuery, setSearchQuery] = useState("");

  const upcomingFittings = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return orders
      .filter((order) => order.status === "In progress")
      .map((order) => ({
        order,
        client: clients.find((item) => item.id === order.clientId),
      }))
      .filter(({ order, client }) =>
        `${client?.name ?? ""} ${order.styleName} ${order.styleType}`
          .toLowerCase()
          .includes(query),
      )
      .slice(0, 3);
  }, [clients, orders, searchQuery]);
  const inProgressOrders = orders.filter((order) => order.status === "In progress").length;
  const completedOrders = orders.filter((order) => order.status === "Delivered").length;
  const profileInitials = profile.fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  const renderHomeDashboard = (): React.JSX.Element => (
    <View style={styles.container}>
      {/* Dashboard Header */}
      <View style={styles.fixedHeader}>
        <StaticBar
          title="Good morning,"
          contentText={profile.businessName || "Your atelier"}
          profileContent={profileInitials}
          showOnlineDot
        />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Search */}
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search clients or orders"
        />

        {/* Order Summary */}
        <OrderSummaryCard
          totalOrders={orders.length}
          growthText="ALL TIME"
          inProgress={inProgressOrders}
          completed={completedOrders}
          upcoming={inProgressOrders}
        />

        {/* First row of action cards */}
        <View style={styles.actionRow}>
          <QuickActionCard
            title={"New\nmeasurement"}
            description="Record a client fitting"
            iconName="pencil-outline"
            iconBackgroundColor="#F3E7DF"
            iconColor="#8E5B49"
            linkTo="/measurement/new"
          />

          <QuickActionCard
            title="Add client"
            description="Create a client profile"
            iconName="person-add-outline"
            iconBackgroundColor="#E4EAE2"
            iconColor="#546B53"
            linkTo="/clients/add"
          />
        </View>

        {/* Second row of action cards */}
        <View style={styles.actionRow}>
          <QuickActionCard
            title={"View\nmeasurement"}
            description="View client measurement records"
            iconName="reader-outline"
            iconBackgroundColor="#F3E7DF"
            iconColor="#8E5B49"
            linkTo="/measurement"
          />

          <QuickActionCard
            title="Check orders"
            description="View and manage client orders"
            iconName="cart-outline"
            iconBackgroundColor="#F3E7DF"
            iconColor="#8E5B49"
            linkTo="/orders"
          />
        </View>

        {/* Upcoming Fittings Header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Upcoming fittings
          </Text>

          <TouchableOpacity
            style={styles.viewAllButton}
            onPress={() => setCurrentTab("Clients")}
            activeOpacity={0.75}
          >
            <Text style={styles.viewAllText}>View all</Text>
            <Ionicons
              name="arrow-forward"
              size={14}
              color="#7A2532"
            />
          </TouchableOpacity>
        </View>

        {/* Upcoming Fitting Clients */}
        {upcomingFittings.length > 0 ? (
        upcomingFittings.map(({ client, order }) => {
            return (
              <View
              key={order.id}
                style={styles.fittingCard}
              >
              {client ? <View
                style={[styles.avatar, { backgroundColor: client.avatarBg }]}
              >
                <Text style={styles.avatarText}>{client.initials}</Text>
              </View> : null}

                <View style={styles.fittingMiddle}>
                  <Text style={styles.fittingClientName}>
                  {client?.name ?? "Client"}
                  </Text>

                  <Text style={styles.fittingDetails}>
                  {order.styleName} · {order.styleType}
                  </Text>
                </View>

                <Text style={styles.fittingDateLabel}>
                {order.deliveryDate}
                </Text>
              </View>
            );
          })
        ) : (
          <View style={styles.fittingCard}>
            <Text style={styles.fittingDetails}>
              {error
                ? `Could not load data: ${error}`
                : loading
                  ? "Loading atelier data..."
                  : "No active orders found."}
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.screenWrapper}>
        {currentTab === "Home" && renderHomeDashboard()}

        {currentTab === "Clients" && <ClientsScreen />}

      </View>

      <BottomNav
        activeTab={currentTab}
        onSelectTab={(selectedTab) => {
          if (selectedTab === "Profile") {
            router.replace("/profile");
            return;
          }

          setCurrentTab(selectedTab);
        }}
        onNewPress={() => router.push('/catalogue')}
      />
    </SafeAreaView>
  );
}
