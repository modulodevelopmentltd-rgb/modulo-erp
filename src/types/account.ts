export type Account = {
  id: string
  code: string
  name: string
  type: 'Asset' | 'Liability' | 'Equity' | 'Revenue' | 'Expense' | 'Other'
  sub_classification: string
  normal_balance: 'Debit' | 'Credit'
  is_archived: boolean
  opening_balance: number
}
