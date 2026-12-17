import { useEffect, useRef, useState } from 'react';
import {
  AnalyticalTable,
  Card,
  CardHeader,
  Icon,
  ObjectStatus,
  ShellBar,
  ShellBarItem,
  Text,
  Title,
} from '@ui5/webcomponents-react';
import { BarChart, DonutChart, LineChart } from '@ui5/webcomponents-react-charts';
import '@ui5/webcomponents-icons/dist/lead.js';
import '@ui5/webcomponents-icons/dist/sales-order.js';
import '@ui5/webcomponents-icons/dist/receipt.js';
import '@ui5/webcomponents-icons/dist/customer.js';
import '@ui5/webcomponents-icons/dist/light-mode.js';
import '@ui5/webcomponents-icons/dist/dark-mode.js';
import { kpis, monthlyRevenue, orders, orderStatus, salesByRegion, statusState } from './data.js';
import { applyTheme, prefersDark } from './theme.js';
import './App.css';

const currency = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);
const compact = (n) =>
  new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(n);

const orderColumns = [
  { Header: 'Order', accessor: 'id', width: 110 },
  { Header: 'Customer', accessor: 'customer' },
  { Header: 'Date', accessor: 'date', width: 120 },
  {
    Header: 'Amount',
    accessor: 'amount',
    hAlign: 'End',
    width: 130,
    Cell: ({ value }) => currency(value),
  },
  {
    Header: 'Status',
    accessor: 'status',
    width: 140,
    Cell: ({ value }) => <ObjectStatus state={statusState[value]}>{value}</ObjectStatus>,
  },
];

export default function App() {
  const [dark, setDark] = useState(prefersDark);

  const firstRun = useRef(true);
  useEffect(() => {
    // The starting theme is applied in main.jsx before the first render.
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    applyTheme(dark);
  }, [dark]);

  return (
    <div className="app">
      <ShellBar primaryTitle="Fiori Dashboard" secondaryTitle="Sales overview">
        <ShellBarItem
          icon={dark ? 'light-mode' : 'dark-mode'}
          text={dark ? 'Light theme' : 'Dark theme'}
          onClick={() => setDark((d) => !d)}
        />
      </ShellBar>

      <main className="content">
        <header className="page-header">
          <Title level="H2" size="H2">Sales Overview</Title>
          <Text className="muted">Sample data · replace src/data.js with your own source</Text>
        </header>

        <section className="kpi-grid">
          {kpis.map((k) => (
            <Card key={k.title} className="kpi-card">
              <div className="kpi">
                <div className="kpi-top">
                  <Text className="muted">{k.title}</Text>
                  <Icon name={k.icon} className="kpi-icon" />
                </div>
                <div className="kpi-value">{k.value}</div>
                <div className="kpi-bottom">
                  <Text className="muted">{k.unit}</Text>
                  <ObjectStatus state={k.state}>{k.trend}</ObjectStatus>
                </div>
              </div>
            </Card>
          ))}
        </section>

        <section className="chart-grid">
          <Card
            className="span-2"
            header={<CardHeader titleText="Monthly revenue" subtitleText="Actual vs. target, 2026" />}
          >
            <div className="chart">
              <LineChart
                style={{ height: '100%' }}
                dataset={monthlyRevenue}
                dimensions={[{ accessor: 'month' }]}
                measures={[
                  { accessor: 'revenue', label: 'Revenue', formatter: compact },
                  { accessor: 'target', label: 'Target', formatter: compact, hideDataLabel: true, lineConfig: { strokeDasharray: '4 4' } },
                ]}
              />
            </div>
          </Card>

          <Card header={<CardHeader titleText="Orders by status" subtitleText="Last 90 days" />}>
            <div className="chart">
              <DonutChart
                style={{ height: '100%' }}
                dataset={orderStatus}
                dimension={{ accessor: 'status' }}
                measure={{ accessor: 'count' }}
              />
            </div>
          </Card>

          <Card header={<CardHeader titleText="Sales by region" subtitleText="This quarter" />}>
            <div className="chart">
              <BarChart
                style={{ height: '100%' }}
                dataset={salesByRegion}
                dimensions={[{ accessor: 'region' }]}
                measures={[{ accessor: 'sales', label: 'Sales', formatter: compact }]}
              />
            </div>
          </Card>

          <Card
            className="span-2"
            header={<CardHeader titleText="Recent orders" subtitleText={`${orders.length} orders`} />}
          >
            <div className="table-scroll">
              <AnalyticalTable columns={orderColumns} data={orders} visibleRows={orders.length} />
            </div>
          </Card>
        </section>
      </main>
    </div>
  );
}
