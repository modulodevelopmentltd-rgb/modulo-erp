import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function Dashboard() {
  const modules = [
    {
      title: 'Core Accounting',
      description: 'Manage financial records, invoices, and ledgers',
      icon: '📊',
    },
    {
      title: 'Projects',
      description: 'Track project progress and timelines',
      icon: '📁',
    },
    {
      title: 'HR & Payroll',
      description: 'Manage employees and payroll processing',
      icon: '👥',
    },
    {
      title: 'Procurement',
      description: 'Handle purchasing and supplier management',
      icon: '🛒',
    },
  ]

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-600 mt-2">Welcome to Modulo ERP - Your Enterprise Resource Planning Solution</p>
      </div>

      {/* Welcome Card */}
      <Card className="mb-8 border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="text-primary">Welcome to Modulo ERP</CardTitle>
          <CardDescription>
            Your centralized platform for managing all business operations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-slate-700">
            This is a modern, comprehensive ERP system designed to streamline your business processes.
            Navigate through the sidebar to access different modules and features.
          </p>
        </CardContent>
      </Card>

      {/* Module Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {modules.map((module) => (
          <Card key={module.title} className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <div className="text-4xl mb-2">{module.icon}</div>
              <CardTitle className="text-lg">{module.title}</CardTitle>
              <CardDescription>{module.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-slate-600">Total Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">0</div>
            <p className="text-xs text-slate-500 mt-1">No users configured</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-slate-600">Active Modules</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">7</div>
            <p className="text-xs text-slate-500 mt-1">All modules ready</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-slate-600">System Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-accent">✓</div>
            <p className="text-xs text-slate-500 mt-1">All systems operational</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
