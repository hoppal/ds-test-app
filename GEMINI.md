# Project Overview

This project appears to be a web application that uses the **Prism Design System**. The design system includes a React component library called **`@prism/ui`**.

**Design System Manager:** [https://hoppal.github.io/DS_Manager/#/manager](https://hoppal.github.io/DS_Manager/#/manager) - Use this as the primary reference for styles and components.

The application's styling is based on a set of design tokens and typography rules. The primary color is Teal (`#00af91`). The main font is 'Inter'.

## Component Library: @prism/ui

The following components are available from the `@prism/ui` library:

*   `Button`
*   `Card`
*   `StatCard`
*   `DataTable`
*   `Alert`
*   `Input`
*   `DonutChart`
*   `MiniBarChart`
*   `DashboardLayout`
*   `Sidebar`

## Key APIs

Examples of how to use some of the components:

```jsx
// Layout Wrappers
<DashboardLayout>
  <ChildrenComponents />
</DashboardLayout>

// Data Display
<StatCard title="Total Spend" value="$90,000" trend="+13%" trendDirection="up" data={[10,20,30,40,50]} />
<DataTable 
  title="Suppliers" 
  columns={[{ header: 'Name', key: 'name' }, { header: 'Status', key: 'status' }]} 
  data={[{ name: 'Acme', status: 'Active' }]} 
/>

// Charts
<DonutChart title="Device Usage" data={[{ name: 'Mobile', value: 60 }, { name: 'Desktop', value: 40 }]} />
<MiniBarChart title="Weekly Traffic" data={[{ name: 'Mon', value: 400 }]} />

// UI Elements
<Alert variant="info|success|warning|error">Message</Alert>
<Button variant="primary|secondary|outline|ghost|danger">Label</Button>
<Input placeholder="Search..." />
```

## Development Conventions

*   **Component Usage:** Always use components from `@prism/ui`.
*   **Card Styling:** Cards should have a white background, `shadow-md`, `rounded-lg`, and `p-6`.
*   **Table Styling:** In data tables, numbers should be right-aligned, and headers should be uppercase.
*   **Chart Styling:** Charts should use the teal color (`#00af91`) and should not have gridlines.

## Building and Running

To start the development server:

1.  Navigate to the app directory: `cd ds-test-app`
2.  Install dependencies: `npm install`
3.  Run the dev server: `npm run dev`
4.  Build for production: `npm run build`
