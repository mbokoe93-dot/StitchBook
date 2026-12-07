
import { StyleSheet } from 'react-native';

export const clientsStyles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FAF6F0',
  },
  fixedHeaderContainer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: '#FAF6F0',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  subTitle: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.4,
    color: '#8C3B47',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  screenTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1E1916',
    fontFamily: 'serif',
  },
  addClientCircleBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#6E1E2A',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#6E1E2A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 14,
    height: 50,
    borderWidth: 1,
    borderColor: '#EDE7E1',
    marginBottom: 18,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: '#1E1916',
  },
  tabsRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E6DFD7',
    gap: 24,
  },
  tabButton: {
    paddingBottom: 10,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTabButton: {
    borderBottomColor: '#6E1E2A',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8C827A',
  },
  activeTabText: {
    color: '#6E1E2A',
    fontWeight: '700',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 28,
    gap: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#EDE7E1',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#3B332E',
  },
  cardMiddle: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  clientName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E1916',
  },
  clientMeta: {
    fontSize: 12.5,
    color: '#8C827A',
  },
  cardRight: {
    alignItems: 'flex-end',
  },
  updatedLabel: {
    fontSize: 9.5,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: '#9C928A',
    marginBottom: 3,
  },
  updatedDate: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#7A2532',
  },

  // EMPTY CLIENT LIST
  emptyBox: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
  },
  emptyText: {
    fontSize: 14,
    color: '#8C827A',
    marginTop: 12,
    fontWeight: '500',
  },
});