import React, { useState } from 'react';
import './DataTable.css';

const DataTable = () => {
  const initialData = [
    { id: 1, customer: 'John Smith', email: 'john@example.com', product: 'MacBook Pro', amount: '$2,499', status: 'Completed', date: '2026-02-15' },
    { id: 2, customer: 'Sarah Johnson', email: 'sarah@example.com', product: 'iPhone 15', amount: '$999', status: 'Pending', date: '2026-02-14' },
    { id: 3, customer: 'Michael Brown', email: 'michael@example.com', product: 'iPad Air', amount: '$599', status: 'Completed', date: '2026-02-14' },
    { id: 4, customer: 'Emily Davis', email: 'emily@example.com', product: 'AirPods Pro', amount: '$249', status: 'Completed', date: '2026-02-13' },
    { id: 5, customer: 'David Wilson', email: 'david@example.com', product: 'Apple Watch', amount: '$399', status: 'Cancelled', date: '2026-02-13' },
    { id: 6, customer: 'Lisa Anderson', email: 'lisa@example.com', product: 'Magic Keyboard', amount: '$299', status: 'Completed', date: '2026-02-12' },
    { id: 7, customer: 'James Taylor', email: 'james@example.com', product: 'Mac Mini', amount: '$699', status: 'Pending', date: '2026-02-12' },
    { id: 8, customer: 'Emma Martinez', email: 'emma@example.com', product: 'Studio Display', amount: '$1,599', status: 'Completed', date: '2026-02-11' },
    { id: 9, customer: 'Robert Garcia', email: 'robert@example.com', product: 'HomePod Mini', amount: '$99', status: 'Completed', date: '2026-02-11' },
    { id: 10, customer: 'Olivia Rodriguez', email: 'olivia@example.com', product: 'AirTag 4 Pack', amount: '$99', status: 'Pending', date: '2026-02-10' },
  ];

  const [data, setData] = useState(initialData);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }

    const sortedData = [...data].sort((a, b) => {
      if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
      if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
      return 0;
    });

    setData(sortedData);
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return '⇅';
    return sortConfig.direction === 'asc' ? '↑' : '↓';
  };

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = data.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(data.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const getStatusClass = (status) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'status-completed';
      case 'pending':
        return 'status-pending';
      case 'cancelled':
        return 'status-cancelled';
      default:
        return '';
    }
  };

  return (
    <div className="table-container card">
      <div className="table-header">
        <h3 className="table-title">Recent Orders</h3>
        <button className="export-button">
          📥 Export
        </button>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('id')}>
                ID {getSortIcon('id')}
              </th>
              <th onClick={() => handleSort('customer')}>
                Customer {getSortIcon('customer')}
              </th>
              <th onClick={() => handleSort('email')}>
                Email {getSortIcon('email')}
              </th>
              <th onClick={() => handleSort('product')}>
                Product {getSortIcon('product')}
              </th>
              <th onClick={() => handleSort('amount')}>
                Amount {getSortIcon('amount')}
              </th>
              <th onClick={() => handleSort('status')}>
                Status {getSortIcon('status')}
              </th>
              <th onClick={() => handleSort('date')}>
                Date {getSortIcon('date')}
              </th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((row) => (
              <tr key={row.id}>
                <td>#{row.id}</td>
                <td className="customer-cell">{row.customer}</td>
                <td className="email-cell">{row.email}</td>
                <td>{row.product}</td>
                <td className="amount-cell">{row.amount}</td>
                <td>
                  <span className={`status-badge ${getStatusClass(row.status)}`}>
                    {row.status}
                  </span>
                </td>
                <td>{row.date}</td>
                <td>
                  <div className="action-buttons">
                    <button className="action-btn view-btn" title="View">👁️</button>
                    <button className="action-btn edit-btn" title="Edit">✏️</button>
                    <button className="action-btn delete-btn" title="Delete">🗑️</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <div className="pagination-info">
          Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, data.length)} of {data.length} entries
        </div>
        <div className="pagination-buttons">
          <button
            className="pagination-btn"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index + 1}
              className={`pagination-btn ${currentPage === index + 1 ? 'active' : ''}`}
              onClick={() => handlePageChange(index + 1)}
            >
              {index + 1}
            </button>
          ))}
          <button
            className="pagination-btn"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default DataTable;
