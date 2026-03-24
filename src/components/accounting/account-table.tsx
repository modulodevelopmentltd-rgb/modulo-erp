"use client"

import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { useAccountStore } from '@/stores/account-store'
import type { Account } from '@/types/account'

interface AccountTableProps {
  onEditAccount: (account: Account) => void
}

export function AccountTable({ onEditAccount }: AccountTableProps) {
  const accounts = useAccountStore((state) => state.accounts)
  const deleteAccount = useAccountStore((state) => state.deleteAccount)

  return (
    <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Code</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Sub-Classification</TableHead>
            <TableHead>Normal Balance</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {accounts.map((account) => (
            <TableRow key={account.id}>
              <TableCell>{account.code}</TableCell>
              <TableCell>{account.name}</TableCell>
              <TableCell>{account.type}</TableCell>
              <TableCell>{account.sub_classification}</TableCell>
              <TableCell>{account.normal_balance}</TableCell>
              <TableCell>
                {account.is_archived ? (
                  <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600">Archived</span>
                ) : (
                  <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs text-emerald-800">Active</span>
                )}
              </TableCell>
              <TableCell>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onEditAccount(account)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => deleteAccount(account.id)}
                  >
                    Delete
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
