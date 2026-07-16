import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ErrorStateProps } from '../models/Account';

export function ErrorState({ message, onRetry, title = 'Ocurrió un problema' }: ErrorStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {title}
      </Text>
      <Text style={styles.message}>
        {message}
      </Text>
      <TouchableOpacity
        accessibilityRole="button"
        onPress={onRetry}
        style={styles.retryButton}
      >
        <Text style={styles.retryText}>
          Reintentar
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    color: '#991b1b',
    fontWeight: '700',
    fontSize: 20,
  },
  message: {
    textAlign: 'center',
    marginTop: 8,
    color: '#475569',
  },
  retryButton: {
    backgroundColor: '#0369a1',
    marginTop: 20,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  retryText: {
    fontWeight: '700',
    color: '#fff',
  }
});
