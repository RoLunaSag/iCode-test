import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { DetailRowProps } from '../models/Account';

export function DetailRow({
  label,
  value,
  emphasized = false,
}: DetailRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.valueText, emphasized && styles.emphasized]}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    borderBottomColor: '#e2e8f0',
    paddingVertical: 20,
    borderBottomWidth: 1,
  },
  label: {
    fontSize: 13,
    color: '#64748b',
  },
  valueText: {
    marginTop: 6,
    color: '#0f172a',
    fontSize: 18,
    fontWeight: '600',
  },
  emphasized: {
    fontSize: 25,
    fontWeight: '800',
    color: '#075985',
  }
});
