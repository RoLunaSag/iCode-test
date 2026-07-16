import React, { useCallback, useState } from 'react';
import { AccountDetail } from '../screens/AccountDetail';
import { AccountsScreen } from '../screens/AccountsScreen';
import type { Account } from '../models/Account';

export function AppNavigator() {
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);
  const goBack = useCallback(() => setSelectedAccount(null), []);

  return selectedAccount ? (
    <AccountDetail
      account={selectedAccount}
      onBack={goBack}
    />
  ) : (
    <AccountsScreen
      onSelectAccount={setSelectedAccount}
    />
  );
}
