"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { useAccountStore } from '@/stores/account-store'
import type { Account } from '@/types/account'

type FormState = {
  code: string
  name: string
  type: Account['type']
  normal_balance: Account['normal_balance']
}

const initialState: FormState = {
  code: '',
  name: '',
  type: 'Asset',
  normal_balance: 'Debit',
}

export function AddAccountModal({ accountToEdit, onClose }: { accountToEdit?: Account; onClose?: () => void }) {
  const [isOpen, setIsOpen] = useState(!!accountToEdit)
  const [form, setForm] = useState<FormState>({ ...initialState })
  const addAccount = useAccountStore((state) => state.addAccount)
  const updateAccount = useAccountStore((state) => state.updateAccount)

  // Pre-fill form when editing
  useEffect(() => {
    if (accountToEdit) {
      setForm({
        code: accountToEdit.code,
        name: accountToEdit.name,
        type: accountToEdit.type,
        normal_balance: accountToEdit.normal_balance,
      })
      setIsOpen(true)
    } else {
      setForm({ ...initialState })
      setIsOpen(false)
    }
  }, [accountToEdit])

  const handleSave = () => {
    if (accountToEdit) {
      // Update existing account
      updateAccount(accountToEdit.id, {
        code: form.code,
        name: form.name,
        type: form.type,
        normal_balance: form.normal_balance,
      })
      console.log('Account updated:', accountToEdit.id, form)
    } else {
      // Add new account
      const account: Account = {
        id: crypto.randomUUID(),
        code: form.code,
        name: form.name,
        type: form.type,
        sub_classification: 'Unspecified',
        normal_balance: form.normal_balance,
        is_archived: false,
        opening_balance: 0,
      }

      addAccount(account)
      console.log('New account created:', account)
    }

    setForm({ ...initialState })
    setIsOpen(false)
    onClose?.()
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
      setIsOpen(open)
      if (!open) {
        // Reset form when modal closes
        setForm({ ...initialState })
      }
    }}>
      <DialogTrigger>
        <Button className="bg-primary text-white hover:bg-primary/80">Add Account</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{accountToEdit ? 'Edit Account' : 'Add New Account'}</DialogTitle>
          <DialogDescription>
            {accountToEdit ? 'Update the account details.' : 'Enter details for the new Chart of Accounts record.'}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 pt-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700" htmlFor="account-code">
              Code
            </label>
            <input
              id="account-code"
              value={form.code}
              onChange={(e) => setForm((prev) => ({ ...prev, code: e.target.value }))}
              placeholder="1000"
              className="w-full rounded-md border border-slate-300 px-2 py-2 focus:ring-2 focus:ring-primary/50"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700" htmlFor="account-name">
              Name
            </label>
            <input
              id="account-name"
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="Cash"
              className="w-full rounded-md border border-slate-300 px-2 py-2 focus:ring-2 focus:ring-primary/50"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700" htmlFor="account-type">
                Type
              </label>
              <select
                id="account-type"
                value={form.type}
                onChange={(e) => setForm((prev) => ({ ...prev, type: e.target.value as Account['type'] }))}
                className="w-full rounded-md border border-slate-300 px-2 py-2 focus:ring-2 focus:ring-primary/50"
              >
                <option value="Asset">Asset</option>
                <option value="Liability">Liability</option>
                <option value="Equity">Equity</option>
                <option value="Revenue">Revenue</option>
                <option value="Expense">Expense</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700" htmlFor="normal-balance">
                Normal Balance
              </label>
              <select
                id="normal-balance"
                value={form.normal_balance}
                onChange={(e) => setForm((prev) => ({ ...prev, normal_balance: e.target.value as Account['normal_balance'] }))}
                className="w-full rounded-md border border-slate-300 px-2 py-2 focus:ring-2 focus:ring-primary/50"
              >
                <option value="Debit">Debit</option>
                <option value="Credit">Credit</option>
              </select>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
