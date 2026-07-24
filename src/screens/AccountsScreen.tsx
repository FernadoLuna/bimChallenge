import React, { useCallback, useMemo } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AccountCard from '../components/AccountCard';
import { useAccounts } from '../hooks/useAccounts';
import { Account } from '../models/Account';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

export default function AccountsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { accounts, loading, refreshing, error, refresh, retry } = useAccounts();

  const onPressAccount = useCallback(
    (account: Account) => navigation.navigate('AccountDetail', { account }),
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: Account }) => (
      <AccountCard account={item} onPress={onPressAccount} />
    ),
    [onPressAccount],
  );

  const totalBalance = useMemo(
    () =>
      accounts.reduce((sum, account) => sum + account.balance, 0),
    [accounts],
  );

  const listHeaderComponent = useMemo(
    () => (
      <View style={styles.headerSection}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.subtitle}>Balance total</Text>
            <Text style={styles.totalBalance}>${totalBalance.toFixed(2)}</Text>
          </View>
          <Text style={styles.headerEmoji}>🏧</Text>
        </View>
        <View style={styles.accountsCountContainer}>
          <Text style={styles.accountsCount}>{accounts.length} cuenta{accounts.length !== 1 ? 's' : ''}</Text>
        </View>
      </View>
    ),
    [accounts, totalBalance],
  );

  const listEmptyComponent = useMemo(
    () => (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyEmoji}>📭</Text>
        <Text style={styles.emptyTitle}>Sin cuentas</Text>
        <Text style={styles.emptyMessage}>No hay cuentas disponibles en este momento</Text>
      </View>
    ),
    [],
  );

  return (
    <>
      {loading && !refreshing ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#059669" />
          <Text style={styles.message}>Cargando tus cuentas...</Text>
        </View>
      ) : error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorEmoji}>⚠️</Text>
          <Text style={styles.errorTitle}>Oops, algo salió mal</Text>
          <Text style={styles.errorMessage}>{error}</Text>
          <View style={styles.retryButtonContainer}>
            <Text style={styles.retryText} onPress={retry}>
              Reintentar
            </Text>
          </View>
        </View>
      ) : (
        <FlatList
          data={accounts}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          refreshing={refreshing}
          onRefresh={refresh}
          ListHeaderComponent={listHeaderComponent}
          ListEmptyComponent={listEmptyComponent}
          scrollEnabled={accounts.length > 0}
        />
      )}
      </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  headerSection: {
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 20,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 13,
    color: '#9ca3af',
    fontWeight: '600',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  totalBalance: {
    fontSize: 32,
    fontWeight: '800',
    color: '#059669',
    letterSpacing: -1,
  },
  headerEmoji: {
    fontSize: 40,
  },
  accountsCountContainer: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#f0fdf4',
    borderRadius: 8,
  },
  accountsCount: {
    fontSize: 12,
    fontWeight: '700',
    color: '#059669',
    letterSpacing: 0.3,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  message: {
    marginTop: 16,
    color: '#6b7280',
    fontSize: 16,
    fontWeight: '500',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  errorEmoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
    textAlign: 'center',
  },
  errorMessage: {
    fontSize: 15,
    color: '#6b7280',
    marginBottom: 24,
    textAlign: 'center',
  },
  retryButtonContainer: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#059669',
    borderRadius: 12,
  },
  retryText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 60,
  },
  emptyEmoji: {
    fontSize: 52,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
  },
  emptyMessage: {
    fontSize: 14,
    color: '#9ca3af',
  },
});
