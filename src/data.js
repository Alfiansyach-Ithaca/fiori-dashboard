// Sample data for the starter dashboard. Replace with your own API calls.

export const kpis = [
  { title: 'Revenue', value: '$1.42M', unit: 'this quarter', trend: '+8.4%', state: 'Positive', icon: 'lead' },
  { title: 'Open Orders', value: '326', unit: 'awaiting delivery', trend: '-3.1%', state: 'Positive', icon: 'sales-order' },
  { title: 'Overdue Invoices', value: '41', unit: 'past due date', trend: '+5', state: 'Negative', icon: 'receipt' },
  { title: 'Customer Satisfaction', value: '4.6', unit: 'out of 5', trend: '+0.2', state: 'Positive', icon: 'customer' },
];

export const monthlyRevenue = [
  { month: 'Jan', revenue: 382000, target: 360000 },
  { month: 'Feb', revenue: 401000, target: 370000 },
  { month: 'Mar', revenue: 395000, target: 380000 },
  { month: 'Apr', revenue: 428000, target: 390000 },
  { month: 'May', revenue: 446000, target: 400000 },
  { month: 'Jun', revenue: 432000, target: 410000 },
  { month: 'Jul', revenue: 461000, target: 420000 },
  { month: 'Aug', revenue: 478000, target: 430000 },
  { month: 'Sep', revenue: 469000, target: 440000 },
  { month: 'Oct', revenue: 492000, target: 450000 },
  { month: 'Nov', revenue: 507000, target: 460000 },
  { month: 'Dec', revenue: 524000, target: 470000 },
];

export const salesByRegion = [
  { region: 'Jakarta', sales: 412000 },
  { region: 'Surabaya', sales: 268000 },
  { region: 'Bandung', sales: 231000 },
  { region: 'Medan', sales: 174000 },
  { region: 'Makassar', sales: 129000 },
];

export const orderStatus = [
  { status: 'Delivered', count: 812 },
  { status: 'In Transit', count: 214 },
  { status: 'Processing', count: 112 },
  { status: 'Cancelled', count: 37 },
];

export const orders = [
  { id: 'SO-10482', customer: 'PT Nusantara Retail', date: '2026-12-16', amount: 18450, status: 'Delivered' },
  { id: 'SO-10481', customer: 'CV Maju Bersama', date: '2026-12-16', amount: 7320, status: 'In Transit' },
  { id: 'SO-10480', customer: 'PT Sinar Logistik', date: '2026-12-15', amount: 25980, status: 'Processing' },
  { id: 'SO-10479', customer: 'Toko Sejahtera', date: '2026-12-15', amount: 2140, status: 'Delivered' },
  { id: 'SO-10478', customer: 'PT Garuda Teknik', date: '2026-12-14', amount: 13675, status: 'Cancelled' },
  { id: 'SO-10477', customer: 'PT Samudra Pangan', date: '2026-12-14', amount: 9810, status: 'In Transit' },
  { id: 'SO-10476', customer: 'CV Karya Mandiri', date: '2026-12-13', amount: 4590, status: 'Delivered' },
  { id: 'SO-10475', customer: 'PT Bumi Energi', date: '2026-12-13', amount: 31200, status: 'Processing' },
  { id: 'SO-10474', customer: 'Toko Berkah Jaya', date: '2026-12-12', amount: 1875, status: 'Delivered' },
  { id: 'SO-10473', customer: 'PT Mitra Kimia', date: '2026-12-12', amount: 12340, status: 'Delivered' },
];

export const statusState = {
  Delivered: 'Positive',
  'In Transit': 'Information',
  Processing: 'Critical',
  Cancelled: 'Negative',
};
