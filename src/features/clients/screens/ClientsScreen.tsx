
import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { CLIENTS_DATA } from '../data/clientsData';
import ClientCard from '../components/ClientCard';
import { clientsStyles as styles } from '../styles/clients.styles';

type FilterTab = 'All' | 'Recent' | 'Favourites';

export default function ClientsScreen(): React.JSX.Element {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<FilterTab>('All');

  const filteredClients = useMemo(() => {
    return CLIENTS_DATA.filter((client) => {
      const matchesSearch =
        client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        client.category.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      if (activeTab === 'Recent') return client.isRecent;

      if (activeTab === 'Favourites') return client.isFavourite;

      return true;
    });
  }, [searchQuery, activeTab]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* FIXED HEADER */}
      <View style={styles.fixedHeaderContainer}>
        <View style={styles.topRow}>
          <View>
            <Text style={styles.subTitle}>YOUR ATELIER</Text>
            <Text style={styles.screenTitle}>Clients</Text>
          </View>

          <TouchableOpacity
            style={styles.addClientCircleBtn}
            activeOpacity={0.8}
            onPress={() => router.push('/clients/add')}
          >
            <Ionicons
              name="person-add-outline"
              size={20}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        </View>

        {/* SEARCH BAR */}
        <View style={styles.searchContainer}>
          <Ionicons
            name="search-outline"
            size={19}
            color="#9C928A"
          />

          <TextInput
            style={styles.searchInput}
            placeholder="Search clients"
            placeholderTextColor="#9C928A"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />

          <TouchableOpacity activeOpacity={0.7}>
            <Ionicons
              name="options-outline"
              size={20}
              color="#7A2532"
            />
          </TouchableOpacity>
        </View>

        {/* FILTER TABS */}
        <View style={styles.tabsRow}>
          {(['All', 'Recent', 'Favourites'] as FilterTab[]).map(
            (tab) => {
              const isActive = activeTab === tab;
              const label = tab === 'All' ? 'All 128' : tab;

              return (
                <TouchableOpacity
                  key={tab}
                  style={[
                    styles.tabButton,
                    isActive && styles.activeTabButton,
                  ]}
                  onPress={() => setActiveTab(tab)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.tabText,
                      isActive && styles.activeTabText,
                    ]}
                  >
                    {label}
                  </Text>
                </TouchableOpacity>
              );
            },
          )}
        </View>
      </View>

      {/* CLIENT LIST */}
      <FlatList
        data={filteredClients}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ClientCard client={item} />
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons
              name="people-outline"
              size={36}
              color="#9C928A"
            />
            <Text style={styles.emptyText}>
              No clients found.
            </Text>
          </View>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}
