import React from 'react';
import './StatsCards.css';

const StatsCards = () => {
  const stats = [
    {
      id: 1,
      title: 'Total Revenue',
      value: '$54,239',
      change: '+12.5%',
      isPositive: true,
      icon: '💰',
      color: '#667eea',
    },
    {
      id: 2,
      title: 'Total Users',
      value: '8,549',
      change: '+8.2%',
      isPositive: true,
      icon: '👥',
      color: '#f59e0b',
    },
    {
      id: 3,
      title: 'Total Orders',
      value: '1,423',
      change: '-3.1%',
      isPositive: false,
      icon: '🛒',
      color: '#10b981',
    },
    {
      id: 4,
      title: 'Conversion Rate',
      value: '3.24%',
      change: '+0.4%',
      isPositive: true,
      icon: '📈',
      color: '#ef4444',
    },
  ];

  return (
    <div className="stats-cards-container">
      {stats.map((stat) => (
        <div key={stat.id} className="stat-card card">
          <div className="stat-card-header">
            <div className="stat-icon" style={{ backgroundColor: `${stat.color}20`, color: stat.color }}>
              {stat.icon}
            </div>
            <div className={`stat-change ${stat.isPositive ? 'positive' : 'negative'}`}>
              {stat.change}
            </div>
          </div>
          <div className="stat-card-body">
            <h3 className="stat-title">{stat.title}</h3>
            <p className="stat-value">{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
