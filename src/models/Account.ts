// Atchivo con los interfaces de componentes/screens

// Interface de Account
export interface Account {
  id: number;
  balance: number;
  type: string;
  number: string;
}

// Interface de componente AccountCard
export interface AccountCardProps {
  account: Account;
  onPress: (account: Account) => void;
}

// Interface de componente DetailRow
export interface DetailRowProps {
  label: string;
  value: string;
  emphasized?: boolean;
}

// Interface de componente AccountsHeader
export interface AccountsHeaderProps {
  error?: string | null;
}

// Interface de componente LoadingState
export interface LoadingStateProps {
  message?: string;
}

// Interface de componente ErrorState
export interface ErrorStateProps {
  message: string;
  title?: string;
  onRetry: () => void;
}

// Interface de Screen AccountDetail
export interface AccountDetailProps {
  account: Account;
  onBack: () => void;
}

// Interface de Screen AccountsScreenProps
export interface AccountsScreenProps {
  onSelectAccount: (account: Account) => void;
}
