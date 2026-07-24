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

  const listEmptyComponent = useMemo(
    () => <Text style={styles.empty}>No hay cuentas disponibles.</Text>,
    [],
  );

  return (
      <View style={styles.container}>
        <Text style={styles.title}>Cuentas</Text>

        {loading && !refreshing ? (
          <View style={styles.loaderContainer}>
            <ActivityIndicator size="large" color="#2563eb" />
            <Text style={styles.message}>Cargando cuentas...</Text>
          </View>
        ) : error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorTitle}>No se pudieron cargar las cuentas.</Text>
            <Text style={styles.errorMessage}>{error}</Text>
            <Text style={styles.retryText} onPress={retry}>
              Tocar para reintentar
            </Text>
          </View>
        ) : (
          <FlatList
            data={accounts}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
            contentContainerStyle={styles.listContent}
            refreshing={refreshing}
            onRefresh={refresh}
            ListEmptyComponent={listEmptyComponent}
          />
        )}
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  message: {
    marginTop: 12,
    color: '#4b5563',
    fontSize: 16,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#b91c1c',
    marginBottom: 8,
    textAlign: 'center',
  },
  errorMessage: {
    fontSize: 16,
    color: '#4b5563',
    marginBottom: 16,
    textAlign: 'center',
  },
  retryText: {
    color: '#2563eb',
    fontSize: 16,
    fontWeight: '600',
  },
  listContent: {
    paddingBottom: 24,
  },
  empty: {
    color: '#6b7280',
    textAlign: 'center',
    marginTop: 32,
    fontSize: 16,
  },
});
