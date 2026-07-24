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

  const getIconForType = (type: string) => {
    switch (type?.toLowerCase()) {
      case 'ahorros':
      case 'savings':
        return '🏦';
      case 'corriente':
      case 'checking':
        return '💳';
      case 'inversión':
      case 'investment':
        return '📈';
      default:
        return '💰';
    }
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={handlePress}
      activeOpacity={0.85}
    >
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>{getIconForType(account.type)}</Text>
        </View>
        <View style={styles.headerContent}>
          <Text style={styles.type}>{account.type}</Text>
          <Text style={styles.number}>•••• {account.number.slice(-4)}</Text>
        </View>
        <Text style={styles.arrow}>›</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.balanceSection}>
        <Text style={styles.balanceLabel}>Saldo disponible</Text>
        <Text style={styles.balance}>${formattedBalance}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    fontSize: 28,
  },
  headerContent: {
    flex: 1,
  },
  type: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  number: {
    fontSize: 13,
    color: '#9ca3af',
    fontWeight: '500',
    letterSpacing: 1,
  },
  arrow: {
    fontSize: 24,
    color: '#d1d5db',
    fontWeight: '300',
  },
  divider: {
    height: 1,
    backgroundColor: '#f3f4f6',
    marginBottom: 14,
  },
  balanceSection: {
    paddingHorizontal: 4,
  },
  balanceLabel: {
    fontSize: 12,
    color: '#9ca3af',
    fontWeight: '600',
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  balance: {
    fontSize: 24,
    fontWeight: '800',
    color: '#059669',
    letterSpacing: -0.5,
  },
});
