
import React from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  showFilter?: boolean;
}

export default function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search...',
  showFilter = true,
}: SearchBarProps): React.JSX.Element {
  return (
    <View style={styles.container}>
      <Ionicons
        name="search-outline"
        size={20}
        color="#9C928A"
      />

      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#9C928A"
        value={value}
        onChangeText={onChangeText}
      />

      {showFilter && (
        <TouchableOpacity activeOpacity={0.7}>
          <Ionicons
            name="options-outline"
            size={20}
            color="#7A2532"
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#EDE7E1',
    marginBottom: 18,
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: '#1E1916',
  },
});
