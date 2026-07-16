import type { Account } from '../models/Account';

// Me mencionaron que podia usar Mocks en lugar de consumir directamente el endpoint. 
const accountsMock: Account[] = [
  {
    id: 1,
    number: '1234567890',
    type: 'Cuenta Débito',
    balance: 24580.3
  },
  {
    id: 2,
    number: '9988776655',
    type: 'Cuenta Ahorro',
    balance: 1200.5
  },
  {
    id: 3,
    number: '7896238798',
    type: 'Cuenta Débito',
    balance: 5000.15
  },
  {
    id: 4,
    number: '0384673456',
    type: 'Cuenta Ahorro',
    balance: 1200000.0
  },
];

export async function getAccounts(): Promise<Account[]> {

  // Si requieren ver mejor el componente de carga aumenten el valor de este SetTimeout
  await new Promise<void>(resolve => setTimeout(resolve, 500));
  return accountsMock.map(account => ({ ...account }));

}
