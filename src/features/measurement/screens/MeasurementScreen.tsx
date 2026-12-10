
import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Link, router } from 'expo-router';

import SearchBar from '../../../shared/components/SearchBar';
import BottomNav, { type TabName } from '../../../shared/components/BottomNav';
import MeasurementClientCard from '../components/MeasurementClientCard';

import { styles } from '../styles/measurementScreen.styles';
import { useAppData } from '@/shared/data/AppDataContext';

export default function MeasurementScreen(): React.JSX.Element {
  const { clients, measurements, loading, error } = useAppData();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredClients = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return clients.filter((client) =>
      client.name.toLowerCase().includes(query),
    );
  }, [clients, searchQuery]);
  const clientsWithMeasurements = new Set(
    measurements.map((record) => record.clientId),
  ).size;

  const handleSelectTab = (tab: TabName) => {
    if (tab === 'Home') {
      router.replace('/');
    } else if (tab === 'Clients') {
      router.replace('/clientsScreen');
    } else if (tab === 'Profile') {
      router.replace('/profile');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <View style={styles.titleBlock}>
            <Text style={styles.eyebrow}>CLIENT RECORDS</Text>
            <Text style={styles.title}>Measurements</Text>
            <Text style={styles.subtitle}>
              Select a client to view or update
            </Text>
          </View>

          <Link href="/measurement/new" asChild>
            <TouchableOpacity
              style={styles.addButton}
              accessibilityRole="button"
              accessibilityLabel="Add measurement"
            >
              <Ionicons name="add" size={24} color="#fffdf9" />
            </TouchableOpacity>
          </Link>
        </View>

        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search client measurements"
          showFilter={false}
        />

        <View style={styles.summaryCard}>
          <View style={styles.summaryIcon}>
            <Ionicons name="reader-outline" size={19} color="#f0c9ca" />
          </View>

          <View style={styles.summaryText}>
            <Text style={styles.summaryCount}>
              {measurements.length} client records
            </Text>

            <Text style={styles.summaryUpdated}>
              {clientsWithMeasurements} clients with records
            </Text>
          </View>

          <View style={styles.summaryPill}>
            <Text style={styles.summaryPillText}>ALL CLIENTS</Text>
          </View>
        </View>

        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Client list</Text>
          <Text style={styles.sortLabel}>Sort: recent</Text>
        </View>

        {filteredClients.length > 0 ? (
          <View style={styles.list}>
            {filteredClients.map((client) => (
              <MeasurementClientCard
                key={client.id}
                client={client}
                onPress={() =>
                  router.push({
                    pathname: '/measurement/new',
                    params: { clientId: client.id },
                  })
                }
              />
            ))}
          </View>
        ) : (
          <Text style={styles.emptyText}>
            {error
              ? `Could not load measurements: ${error}`
              : loading
                ? 'Loading measurements...'
                : 'No clients found. Add a client to record measurements.'}
          </Text>
        )}

        <Link href="/measurement/new" asChild>
          <TouchableOpacity
            style={styles.primaryButton}
            accessibilityRole="button"
          >
            <Ionicons name="add" size={18} color="#fffdf9" />
            <Text style={styles.primaryButtonText}>
              Enter new measurement
            </Text>
          </TouchableOpacity>
        </Link>
      </ScrollView>

      <BottomNav
        activeTab="Clients"
        onSelectTab={handleSelectTab}
        onNewPress={() => router.push('/catalogue')}
      />
    </SafeAreaView>
  );
}
