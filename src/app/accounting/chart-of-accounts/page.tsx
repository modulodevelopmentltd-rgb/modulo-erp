"use client"

import { useState } from 'react'
import { AccountTable } from '@/components/accounting/account-table'
import { AddAccountModal } from '@/components/accounting/add-account-modal'
import type { Account } from '@/types/account'

export default function ChartOfAccountsPage() {
  const [accountToEdit, setAccountToEdit] = useState<Account | undefined>(undefined)

  const handleEditAccount = (account: Account) => {
    setAccountToEdit(account)
  }

  const handleCloseModal = () => {
    setAccountToEdit(undefined)
  }

  return (
    <div className="p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Chart of Accounts</h1>
          <p className="text-sm text-slate-500">Manage your financial account list</p>
        </div>
        <div>
          <AddAccountModal accountToEdit={accountToEdit} onClose={handleCloseModal} />
        </div>
      </div>
      <AccountTable onEditAccount={handleEditAccount} />
    </div>
  )
}
