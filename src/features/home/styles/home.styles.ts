
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Main screen layout
  safeArea: {
    flex: 1,
    backgroundColor: '#FAF6F0',
  },

  screenWrapper: {
    flex: 1,
  },

  container: {
    flex: 1,
    backgroundColor: '#FAF6F0',
  },

  fixedHeader: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 32,
  },

  // Tutor's quick action card rows
  actionRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 16,
  },

  // Retained for compatibility with existing components
  actionsRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 16,
    marginBottom: 24,
  },

  actionCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#EDE7E1',
  },

  actionIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },

  actionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E1916',
    marginBottom: 4,
    lineHeight: 21,
  },

  actionSubtitle: {
    fontSize: 12,
    color: '#8C827A',
  },

  // Upcoming fittings section
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 14,
    padding: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EDE7E1',
  },

  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1E1916',
    fontFamily: 'serif',
    flex: 1,
  },

  viewAllButton: {
    backgroundColor: '#FAF6F0',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#EDE7E1',
  },

  viewAllText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#7A2532',
  },

  // Upcoming fitting client cards
  fittingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#EDE7E1',
    marginBottom: 12,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  avatarText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#3B332E',
  },

  fittingMiddle: {
    flex: 1,
  },

  fittingClientName: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#1E1916',
    marginBottom: 3,
  },

  fittingDetails: {
    fontSize: 12.5,
    color: '#8C827A',
  },

  fittingDateLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#7A2532',
  },

  // Placeholder screen
  placeholderScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  placeholderText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E1916',
  },
});
