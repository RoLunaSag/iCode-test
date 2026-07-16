import React, { useCallback } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import { useAccounts } from '../hooks/useAccounts';
import { AccountCard } from '../components/AccountCard';
import { AccountsHeader } from '../components/AccountsHeader';
import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';

import type { Account, AccountsScreenProps } from '../models/Account';

export function AccountsScreen({ onSelectAccount }: AccountsScreenProps) {

  const { accounts, error, isLoading, isRefreshing, refresh, retry } = useAccounts();

  const renderAccount = useCallback(
    ({ item }: { item: Account }) => (
      <AccountCard
      account={item}
      onPress={onSelectAccount}
      />
    ),
    [onSelectAccount]
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.stateContainer}>
        <LoadingState message="Consultando tus cuentas..." />
      </SafeAreaView>
    );
  }

  if (error && accounts.length === 0) {
    return (
      <SafeAreaView style={styles.stateContainer}>
        <ErrorState message={error} onRetry={retry} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        contentContainerStyle={styles.contentView}
        data={accounts}
        keyExtractor={item => item.id.toString()}
        ListHeaderComponent={<AccountsHeader error={error} />}
        refreshControl={
          <RefreshControl
            colors={['#0369a1']}
            onRefresh={refresh}
            refreshing={isRefreshing}
            tintColor="#0369a1"
          />
        }
        renderItem={renderAccount}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  contentView: {
    padding: 20,
  },
  stateContainer: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
});
