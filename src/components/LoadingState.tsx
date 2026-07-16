import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LoadingStateProps } from '../models/Account';

export function LoadingState({ message = 'Cargando... :)' }: LoadingStateProps) {
  return (
    <View style={styles.container}>
      <ActivityIndicator color="#0369a1" size="large" />
      <Text style={styles.message}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    marginTop: 14,
    color: '#475569',
  }
});
