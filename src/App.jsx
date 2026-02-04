import React from 'react'
import Card, { CardHeader, CardTitle, CardContent } from './components/Card'
import Button from './components/Button'
import StatCard from './components/StatCard'
import DataTable from './components/DataTable'
import Alert from './components/Alert'
import Input from './components/Input'
import DonutChart from './components/DonutChart'
import MiniBarChart from './components/MiniBarChart'
import DashboardLayout from './components/DashboardLayout'
import { Inbox, Search } from 'lucide-react'

function App() {
  // Mock Data
  const orders = [
    { id: 'ORD-001', customer: 'Acme Corp', amount: '€1,200', status: 'Completed' },
    { id: 'ORD-002', customer: 'Global Inc', amount: '€850', status: 'Processing' },
    { id: 'ORD-003', customer: 'TechSol', amount: '€2,300', status: 'Pending' },
    { id: 'ORD-004', customer: 'LogiParts', amount: '€450', status: 'Completed' },
  ];

  const barData = [
    { name: 'Mon', value: 400 },
    { name: 'Tue', value: 300 },
    { name: 'Wed', value: 500 },
    { name: 'Thu', value: 280 },
    { name: 'Fri', value: 590 },
    { name: 'Sat', value: 350 },
    { name: 'Sun', value: 420 },
  ];

  const donutData = [
    { name: 'Desktop', value: 65 },
    { name: 'Mobile', value: 25 },
    { name: 'Tablet', value: 10 },
  ];

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Dashboard</h1>
          <p className="text-neutral-600">Overview of metrics</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary">Settings</Button>
          <Button>Add New</Button>
        </div>
      </div>

      {/* Alert Stack - User Example */}
      <div className="space-y-4 mb-6">
        <Alert variant="success" title="Payment Received">
          Your payment has been processed.
        </Alert>
        <Alert variant="warning" title="Low Stock">
          3 products running low.
        </Alert>
        <Alert variant="error" title="Sync Failed">
          Unable to sync. Retry?
        </Alert>
      </div>

      {/* Stats Grid - User Example */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader><CardTitle>This Month</CardTitle></CardHeader>
          <CardContent>
            <StatCard title="Revenue" value="€45,000" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Last Month</CardTitle></CardHeader>
          <CardContent>
            <StatCard title="Revenue" value="€38,000" />
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <MiniBarChart title="Weekly Traffic" data={barData} />
        </div>
        <div>
          <DonutChart title="Device Distribution" data={donutData} />
        </div>
      </div>

      {/* Search Toolbar - User Example */}
      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <Input className="pl-10" placeholder="Search suppliers..." />
        </div>
        <Button variant="outline">Filters</Button>
      </div>

      {/* Recent Orders - User Example */}
      <Card className="mb-6">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Orders</CardTitle>
          <Button variant="outline" size="sm">Export</Button>
        </CardHeader>
        <CardContent>
          <DataTable
            variant="plain"
            columns={[
              { header: 'Order ID', key: 'id' },
              { header: 'Customer', key: 'customer' },
              { header: 'Amount', key: 'amount' },
              { header: 'Status', key: 'status' },
            ]}
            data={orders}
          />
        </CardContent>
      </Card>

      {/* Empty State - User Example */}
      <Card className="text-center py-12 mb-6">
        <CardContent>
          <div className="text-neutral-300 mb-4">
            <Inbox className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-lg font-semibold text-neutral-700">No suppliers yet</h3>
          <p className="text-neutral-500 mt-1">Get started by adding your first supplier.</p>
          <Button className="mt-4">Add Supplier</Button>
        </CardContent>
      </Card>

      {/* Create Account - User Example */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Create Account</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input label="Email" placeholder="you@example.com" />
            <Input label="Password" type="password" />
            <Button className="w-full">Sign Up</Button>
          </CardContent>
        </Card>
      </div>

      {/* Button Variants - User Example */}
      <div className="bg-white rounded-lg p-6 shadow-md mb-24">
        <h3 className="text-lg font-bold mb-4">Button Variants</h3>
        <div className="flex items-center gap-3">
          <Button>Save Changes</Button>
          <Button variant="secondary">Cancel</Button>
          <Button variant="outline">Reset</Button>
          <Button variant="ghost">Delete</Button>
        </div>
      </div>

      {/* Sticky Footer - User Example */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-50">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <span className="text-sm text-neutral-500">Unsaved changes</span>
          <div className="flex items-center gap-3">
            <Button variant="secondary">Discard</Button>
            <Button>Save Changes</Button>
          </div>
        </div>
      </div>

    </DashboardLayout>
  )
}

export default App
