import React from 'react';
import { View, Text,  } from 'react-native';
import { styles } from '../styles/orderSummary.styles';

interface OrderSummaryCardProps {
  totalOrders: number;
  growthText: string;
  inProgress: number;
  completed: number;
  upcoming: number;
}

export default function OrderSummaryCard({
  totalOrders,
  growthText,
  inProgress,
  completed,
  upcoming,
}: OrderSummaryCardProps): React.JSX.Element {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.subtitle}>THIS MONTH</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{growthText}</Text>
        </View>
      </View>

      <Text style={styles.mainNumber}>{totalOrders} orders</Text>

      <View style={styles.divider} />

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{inProgress}</Text>
          <Text style={styles.statLabel}>In progress</Text>
        </View>

        <View style={styles.verticalLine} />

        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{completed}</Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>

        <View style={styles.verticalLine} />

        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{upcoming}</Text>
          <Text style={styles.statLabel}>Upcoming</Text>
        </View>
      </View>
    </View>
  );
}
