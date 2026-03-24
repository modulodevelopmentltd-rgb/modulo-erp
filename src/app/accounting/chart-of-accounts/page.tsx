import { AccountTable } from '@/components/accounting/account-table'
import { AddAccountModal } from '@/components/accounting/add-account-modal'

export default function ChartOfAccountsPage() {
  return (
    <div className="p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Chart of Accounts</h1>
          <p className="text-sm text-slate-500">Manage your financial account list</p>
        </div>
        <div>
          <AddAccountModal />
        </div>
      </div>
      <AccountTable />
    </div>
  )
}
