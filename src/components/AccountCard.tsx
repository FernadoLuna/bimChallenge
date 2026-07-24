import React, { useCallback, useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Account } from '../models/Account';
import { formatCurrency } from '../utils/formatters';

interface AccountCardProps {
  account: Account;
  onPress: (account: Account) => void;
}

export default function AccountCard({ account, onPress }: AccountCardProps) {
  const formattedBalance = useMemo(
    () => formatCurrency(account.balance),
    [account.balance],
  );

  const handlePress = useCallback(() => onPress(account), [account, onPress]);

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={handlePress}
      activeOpacity={0.7}
    >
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
        <Text style={styles.balance}>${formattedBalance}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  label: {
    color: '#6b7280',
    fontSize: 14,
    fontWeight: '500',
  },
  value: {
    color: '#111827',
    fontSize: 14,
    fontWeight: '600',
  },
  balance: {
    color: '#111827',
    fontSize: 16,
    fontWeight: '700',
  },
});
