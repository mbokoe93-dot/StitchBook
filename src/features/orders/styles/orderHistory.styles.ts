import { StyleSheet } from 'react-native';
import { COLORS } from '../../../shared/themes/colors';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.atelierCream,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 28,
  },
  header: {
    minHeight: 55,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.blushSand,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.warmIvory,
  },
  headerTitle: {
    alignItems: 'center',
  },
  eyebrow: {
    color: COLORS.deeoBurgundy,
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  title: {
    color: COLORS.ink,
    fontFamily: 'serif',
    fontSize: 22,
    fontWeight: '700',
  },
  clientSummary: {
    minHeight: 66,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    marginTop: 8,
    borderRadius: 18,
    backgroundColor: COLORS.deeoBurgundy,
  },
  clientAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.blushSand,
    marginRight: 10,
  },
  clientInitials: {
    color: COLORS.deeoBurgundy,
    fontSize: 12,
    fontWeight: '700',
  },
  clientDetails: {
    flex: 1,
  },
  clientName: {
    color: COLORS.warmIvory,
    fontFamily: 'serif',
    fontSize: 14,
    fontWeight: '700',
  },
  clientSubtitle: {
    marginTop: 3,
    color: '#e8cfd0',
    fontSize: 8,
  },
  profileButton: {
    paddingHorizontal: 4,
    paddingVertical: 8,
  },
  profileText: {
    color: COLORS.warmIvory,
    fontSize: 8,
    fontWeight: '600',
  },
  searchBar: {
    marginTop: 12,
    marginBottom: 4,
  },
  tabs: {
    minHeight: 39,
    flexDirection: 'row',
    alignItems: 'stretch',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.blushSand,
    marginBottom: 10,
  },
  tab: {
    minWidth: 76,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: COLORS.deeoBurgundy,
  },
  tabText: {
    color: COLORS.warmTaupe,
    fontSize: 8,
    fontWeight: '600',
  },
  activeTabText: {
    color: COLORS.deeoBurgundy,
  },
  orderList: {
    gap: 8,
  },
  orderCard: {
    minHeight: 63,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: COLORS.blushSand,
    borderRadius: 15,
    backgroundColor: COLORS.warmIvory,
  },
  statusIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  deliveredIcon: {
    backgroundColor: '#e4e9e1',
  },
  cancelledIcon: {
    backgroundColor: '#eee4de',
  },
  orderDetails: {
    flex: 1,
    minWidth: 0,
  },
  orderName: {
    color: COLORS.ink,
    fontSize: 10,
    fontWeight: '700',
  },
  orderType: {
    marginTop: 3,
    color: COLORS.warmTaupe,
    fontSize: 8,
  },
  orderStatus: {
    marginTop: 4,
    color: '#63795f',
    fontSize: 7,
    fontWeight: '700',
  },
  cancelledStatus: {
    color: COLORS.warmTaupe,
  },
  orderDate: {
    marginLeft: 8,
    color: COLORS.warmTaupe,
    fontSize: 7,
  },
  orderChevron: {
    marginLeft: 6,
  },
  emptyText: {
    paddingVertical: 28,
    color: COLORS.warmTaupe,
    fontSize: 12,
    textAlign: 'center',
  },
  createButton: {
    minHeight: 42,
    height: 42,
    borderRadius: 22,
    marginTop: 16,
  },
  createButtonText: {
    color: COLORS.warmIvory,
    fontSize: 11,
    fontWeight: '700',
  },
});
