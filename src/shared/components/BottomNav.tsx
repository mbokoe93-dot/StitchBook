import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from '@/shared/styles/bottomNavbar.styles';

export type TabName = 'Home' | 'Clients' | 'Profile';

interface BottomNavbarProps {
  activeTab: TabName;
  onSelectTab: (tab: TabName) => void;
  onNewPress?: () => void;
}

export default function BottomNavbar({
  activeTab,
  onSelectTab,
  onNewPress,
}: BottomNavbarProps): React.JSX.Element {
  return (
    <View style={styles.wrapper}>
      <View style={styles.bar}>
        {/* Home Tab */}
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => onSelectTab('Home')}
        >
          <Ionicons
            name={activeTab === 'Home' ? 'grid' : 'grid-outline'}
            size={22}
            color={activeTab === 'Home' ? '#7A2033' : '#9E958E'}
          />
          <Text
            style={[
              styles.tabLabel,
              activeTab === 'Home' && styles.activeLabel,
            ]}
          >
            Home
          </Text>
        </TouchableOpacity>

        {/* Clients Tab */}
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => onSelectTab('Clients')}
        >
          <Ionicons
            name={activeTab === 'Clients' ? 'person-add' : 'person-add-outline'}
            size={22}
            color={activeTab === 'Clients' ? '#7A2033' : '#9E958E'}
          />
          <Text
            style={[
              styles.tabLabel,
              activeTab === 'Clients' && styles.activeLabel,
            ]}
          >
            Clients
          </Text>
        </TouchableOpacity>

        {/* Center Floating Plus Button */}
        <View style={styles.centerSpace}>
          <TouchableOpacity style={styles.plusButton} onPress={onNewPress}>
            <Ionicons name="add" size={28} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.tabLabel}>New</Text>
        </View>

        {/* Profile Tab */}
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => onSelectTab('Profile')}
        >
          <Ionicons
            name={activeTab === 'Profile' ? 'person' : 'person-outline'}
            size={22}
            color={activeTab === 'Profile' ? '#7A2033' : '#9E958E'}
          />
          <Text
            style={[
              styles.tabLabel,
              activeTab === 'Profile' && styles.activeLabel,
            ]}
          >
            Profile
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
