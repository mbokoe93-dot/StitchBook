
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Client } from '../../clients/data/clientsData';
import { styles } from '../styles/measurementClientCard.styles';

interface MeasurementClientCardProps {
  client: Client;
  onPress: () => void;
}

export default function MeasurementClientCard({
  client,
  onPress,
}: MeasurementClientCardProps): React.JSX.Element {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.75}
      accessibilityRole="button"
      accessibilityLabel={`${client.name}, ${client.measurementsCount} measurements`}
    >
      <View
        style={[
          styles.avatar,
          { backgroundColor: client.avatarBg },
        ]}
      >
        <Text style={styles.initials}>
          {client.initials}
        </Text>
      </View>

      <View style={styles.details}>
        <Text style={styles.name}>
          {client.name}
        </Text>

        <Text style={styles.metadata}>
          {client.measurementGender} · {client.measurementsCount} measurements
        </Text>

        <Text style={styles.date}>
          Updated {client.lastUpdated}
        </Text>
      </View>

      <Ionicons
        name="chevron-forward"
        size={18}
        color="#b4a49c"
      />
    </TouchableOpacity>
  );
}
