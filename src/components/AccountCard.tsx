import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { formatCurrency } from '../utils/formatCurrency';
import type { AccountCardProps } from '../models/Account';


export function AccountCard({ account, onPress }: AccountCardProps) {
  return (
    <Pressable
      accessibilityHint="Abre el detalle de la cuenta"
      accessibilityRole="button"
      onPress={() => onPress(account)}
      style={({ pressed }) => [styles.cardbody, pressed && styles.btmpressed]}
    >
      <View style={styles.header}>
        <Text style={styles.texttype}>
          {account.type}
        </Text>
        <Text style={styles.chevron}>
          ›
        </Text>
      </View>
      <Text style={styles.number}>
        •••• {account.number.slice(-4)}
      </Text>
      <Text style={styles.label}>
        Saldo disponible
      </Text>
      <Text style={styles.balance}>
        {formatCurrency(account.balance)}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cardbody: {
    backgroundColor: '#fff',
    borderColor: '#e2e8f0',
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 14,
    padding: 20,
  },
  btmpressed: {
    opacity: 0.7
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  texttype: {
    fontSize: 18,
    color: '#0f172a',
    fontWeight: '700',
  },
  chevron: {
    fontSize: 30,
    color: '#64748b',
  },
  number: {
    marginTop: 4,
    color: '#64748b',
    fontSize: 15,
    letterSpacing: 1,
  },
  label: {
    marginTop: 22,
    fontSize: 13,
    color: '#64748b',
  },
  balance: {
    marginTop: 3,
    fontSize: 25,
    color: '#0f172a',
    fontWeight: '800',
  },
});
