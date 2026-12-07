
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import { CLIENTS_DATA } from "@/features/clients/data/clientsData";
import SearchBar from "@/shared/components/SearchBar";
import OrderSummaryCard from "../components/OrderSummaryCard";
import QuickActionCard from "../components/QuickActionCard";

import BottomNav, { TabName } from "@/shared/components/BottomNav";
import ClientsScreen from "@/features/clients/screens/ClientsScreen";
import StaticBar from "@/shared/components/StaticBar";

import { styles } from "../styles/home.styles";

export default function HomeScreen(): React.JSX.Element {
  const { tab } = useLocalSearchParams<{ tab?: TabName }>();

  const [currentTab, setCurrentTab] = useState<TabName>(
    tab === "Clients" ? "Clients" : "Home"
  );

  const [searchQuery, setSearchQuery] = useState("");

  // Get up to three clients who have upcoming fittings
  const upcomingFittings = CLIENTS_DATA.filter((client) => {
    const fitting = client.upcomingFitting;

    if (!fitting) return false;

    const query = searchQuery.toLowerCase();

    return (
      client.name.toLowerCase().includes(query) ||
      fitting.garment.toLowerCase().includes(query) ||
      fitting.stage.toLowerCase().includes(query)
    );
  }).slice(0, 3);

  const renderHomeDashboard = (): React.JSX.Element => (
    <View style={styles.container}>
      {/* Dashboard Header */}
      <View style={styles.fixedHeader}>
        <StaticBar
          title="Good morning,"
          contentText="Nana’s Atelier"
          profileContent="NA"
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
          totalOrders={24}
          growthText="+12%"
          inProgress={8}
          completed={11}
          upcoming={5}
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
          upcomingFittings.map((client) => {
            const fitting = client.upcomingFitting!;

            return (
              <View
                key={client.id}
                style={styles.fittingCard}
              >
                <View
                  style={[
                    styles.avatar,
                    { backgroundColor: client.avatarBg },
                  ]}
                >
                  <Text style={styles.avatarText}>
                    {client.initials}
                  </Text>
                </View>

                <View style={styles.fittingMiddle}>
                  <Text style={styles.fittingClientName}>
                    {client.name}
                  </Text>

                  <Text style={styles.fittingDetails}>
                    {fitting.garment} · {fitting.stage}
                  </Text>
                </View>

                <Text style={styles.fittingDateLabel}>
                  {fitting.dateLabel}
                </Text>
              </View>
            );
          })
        ) : (
          <View style={styles.fittingCard}>
            <Text style={styles.fittingDetails}>
              No upcoming fittings found.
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
