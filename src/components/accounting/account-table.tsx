"use client"

import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table'
import { useAccountStore } from '@/stores/account-store'

export function AccountTable() {
  const accounts = useAccountStore((state) => state.accounts)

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
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
