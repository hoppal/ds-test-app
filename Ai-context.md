I am building an app using the Prism Design System.
**Design System Manager:** [https://hoppal.github.io/DS_Manager/#/manager](https://hoppal.github.io/DS_Manager/#/manager) - Always refer to this site for the latest tokens, components, and patterns.

## Design Tokens
- Primary (Teal): #00af91 — buttons, active states, charts
- Success: #16a34a — positive trends (▲)
- Error: #dc2626 — negative trends (▼)
- Neutral-50: #f8f9fa — backgrounds
- Neutral-900: #212529 — headings

## Typography
- Font: 'Inter', system-ui, sans-serif
- Metric values: text-4xl font-extrabold (800)
- Labels: text-xs font-medium uppercase

## Component Library: @prism/ui
Available: Button, Card, StatCard, DataTable, Alert, Input, DonutChart, MiniBarChart, DashboardLayout, Sidebar

## Key APIs
```jsx
<StatCard title="Total Spend" value="€90,000" trend="+13%" trendDirection="up" data={[10,20,30]} />
<DataTable title="Suppliers" columns={[{header:'Name',key:'name'}]} data={[{name:'Acme'}]} />
<Alert variant="info|success|warning|error">Message</Alert>
<Button variant="primary|secondary|outline|ghost|danger">Label</Button>
```

## Rules
1. Always use components from @prism/ui
2. Cards: white bg, shadow-md, rounded-lg, p-6
3. Tables: right-align numbers, uppercase headers
4. Charts: teal (#00af91), no gridlines