import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function AppTabs() {
  return (
    <View style={styles.container}>
      <Link href="/homeScreen" asChild>
        <Pressable style={styles.tab}>
          <Text style={styles.label}>Home</Text>
        </Pressable>
      </Link>
      <Link href="/clientsScreen" asChild>
        <Pressable style={styles.tab}>
          <Text style={styles.label}>Clients</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 12,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  tab: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 18,
    backgroundColor: '#6E1E2A',
  },
  label: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
