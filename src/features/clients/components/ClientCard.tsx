
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Client } from '../data/clientsData';
import { clientsStyles as styles } from '../styles/clients.styles';

interface ClientCardProps {
  client: Client;
  onPress?: (client: Client) => void;
}

export default function ClientCard({
  client,
  onPress,
}: ClientCardProps): React.JSX.Element {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.75}
      onPress={() => onPress?.(client)}
    >
      {/* CLIENT AVATAR */}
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

      {/* CLIENT INFORMATION */}
      <View style={styles.cardMiddle}>
        <View style={styles.nameRow}>
          <Text style={styles.clientName}>
            {client.name}
          </Text>

          {client.isFavourite && (
            <Ionicons
              name="star"
              size={14}
              color="#D98A54"
            />
          )}
        </View>

        <Text style={styles.clientMeta}>
          {client.category} · {client.measurementsCount} measurements
        </Text>
      </View>

      {/* UPDATED INFORMATION */}
      <View style={styles.cardRight}>
        <Text style={styles.updatedLabel}>
          UPDATED
        </Text>

        <Text style={styles.updatedDate}>
          {client.lastUpdated}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
