import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/AppNavigator';
import { formatCurrency } from '../utils/formatters';

type AccountDetailRouteProp = RouteProp<RootStackParamList, 'AccountDetail'>;

export default function AccountDetail() {
  const route = useRoute<AccountDetailRouteProp>();
  const { account } = route.params;

  return (
      <View style={styles.container}>
        <Text style={styles.title}>Detalle de cuenta</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>Número</Text>
            <Text style={styles.value}>{account.number}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Tipo</Text>
            <Text style={styles.value}>{account.type}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Saldo</Text>
            <Text style={styles.balance}>${formatCurrency(account.balance)}</Text>
          </View>
        </View>
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  label: {
    color: '#6b7280',
    fontSize: 16,
    fontWeight: '500',
  },
  value: {
    color: '#111827',
    fontSize: 16,
    fontWeight: '700',
  },
  balance: {
    color: '#111827',
    fontSize: 18,
    fontWeight: '800',
  },
});
