import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { DetailRow } from '../components/DetailRow';
import type { AccountDetailProps } from '../models/Account';
import { formatCurrency } from '../utils/formatCurrency';

export function AccountDetail({ account, onBack }: AccountDetailProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <Pressable
        accessibilityRole="button"
        onPress={onBack}
        style={styles.backButton}
      >
        <Text style={styles.backText}>
          ‹ Volver a cuentas
        </Text>
      </Pressable>
      <Text style={styles.titleText}>
        Detalle de cuenta
      </Text>
      <View style={styles.cardBody}>
        <DetailRow
          label="Número"
          value={account.number}
        />
        <DetailRow
          label="Tipo"
          value={account.type}
        />
        <DetailRow
          emphasized
          label="Saldo"
          value={formatCurrency(account.balance)}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    padding: 20,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
  },
  backText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#0369a1',
  },
  titleText: {
    marginBottom: 22,
    marginTop: 12,
    fontSize: 30,
    fontWeight: '800',
    color: '#0f172a',
  },
  cardBody: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    borderRadius: 16,
  },
});
