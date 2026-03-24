import { create } from 'zustand'
import type { Account } from '@/types/account'

type AccountStoreState = {
  accounts: Account[]
  addAccount: (account: Account) => void
  updateAccount: (id: string, updatedData: Partial<Account>) => void
  deleteAccount: (id: string) => void
  setAccounts: (accounts: Account[]) => void
}

const initialAccounts: Account[] = [
  {
    id: '1',
    code: '1000',
    name: 'Cash',
    type: 'Asset',
    sub_classification: 'Current Asset',
    normal_balance: 'Debit',
    is_archived: false,
    opening_balance: 10000,
  },
  {
    id: '2',
    code: '1100',
    name: 'Accounts Receivable',
    type: 'Asset',
    sub_classification: 'Current Asset',
    normal_balance: 'Debit',
    is_archived: false,
    opening_balance: 5000,
  },
  {
    id: '3',
    code: '2000',
    name: 'Accounts Payable',
    type: 'Liability',
    sub_classification: 'Current Liability',
    normal_balance: 'Credit',
    is_archived: false,
    opening_balance: 3000,
  },
  {
    id: '4',
    code: '3000',
    name: "Owner's Equity",
    type: 'Equity',
    sub_classification: 'Equity',
    normal_balance: 'Credit',
    is_archived: false,
    opening_balance: 12000,
  },
  {
    id: '5',
    code: '4000',
    name: 'Sales Revenue',
    type: 'Revenue',
    sub_classification: 'Revenue',
    normal_balance: 'Credit',
    is_archived: false,
    opening_balance: 0,
  },
]

export const useAccountStore = create<AccountStoreState>((set) => ({
  accounts: initialAccounts,
  addAccount: (account) => set((state) => ({ accounts: [...state.accounts, account] })),
  updateAccount: (id, updatedData) => set((state) => ({
    accounts: state.accounts.map(account =>
      account.id === id ? { ...account, ...updatedData } : account
    )
  })),
  deleteAccount: (id) => set((state) => ({
    accounts: state.accounts.filter(account => account.id !== id)
  })),
  setAccounts: (accounts) => set({ accounts }),
}))
