import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AccountsHeaderProps } from '../models/Account';

export function AccountsHeader({ error }: AccountsHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>
        BANCA MÓVIL
      </Text>
      <Text style={styles.title}>
        Mis cuentas
      </Text>
      {error ?
        <Text style={styles.error}>
          {error}
        </Text>
        : null
      }
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 18,
  },
  eyebrow: {
    letterSpacing: 1.5,
    fontSize: 12,
    fontWeight: '800',
    color: '#0369a1',
  },
  title: {
    marginTop: 5,
    fontSize: 32,
    fontWeight: '800',
    color: '#0f172a',
  },
  error: {
    marginTop: 8,
    color: '#991b1b',
  }
});
