import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
import './Charts.css';

const Charts = () => {
  const revenueData = [
    { month: 'Jan', revenue: 4200, orders: 240 },
    { month: 'Feb', revenue: 3800, orders: 220 },
    { month: 'Mar', revenue: 5100, orders: 290 },
    { month: 'Apr', revenue: 4600, orders: 260 },
    { month: 'May', revenue: 6200, orders: 340 },
    { month: 'Jun', revenue: 5800, orders: 310 },
    { month: 'Jul', revenue: 7200, orders: 380 },
  ];

  const salesData = [
    { category: 'Electronics', sales: 4500 },
    { category: 'Clothing', sales: 3200 },
    { category: 'Food', sales: 2800 },
    { category: 'Books', sales: 1900 },
    { category: 'Sports', sales: 2400 },
    { category: 'Home', sales: 3100 },
  ];

  const trafficData = [
    { time: '00:00', visitors: 120 },
    { time: '04:00', visitors: 80 },
    { time: '08:00', visitors: 250 },
    { time: '12:00', visitors: 420 },
    { time: '16:00', visitors: 380 },
    { time: '20:00', visitors: 290 },
    { time: '23:59', visitors: 180 },
  ];

  return (
    <div className="charts-container">
      <div className="chart-card card">
        <div className="chart-header">
          <h3 className="chart-title">Revenue & Orders Overview</h3>
          <select className="chart-filter">
            <option>Last 7 months</option>
            <option>Last 6 months</option>
            <option>Last year</option>
          </select>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="revenue" stroke="#667eea" strokeWidth={3} />
            <Line type="monotone" dataKey="orders" stroke="#f59e0b" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-grid">
        <div className="chart-card card">
          <div className="chart-header">
            <h3 className="chart-title">Sales by Category</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sales" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card card">
          <div className="chart-header">
            <h3 className="chart-title">Website Traffic</h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={trafficData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="visitors" stroke="#ef4444" fill="#ef4444" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Charts;
