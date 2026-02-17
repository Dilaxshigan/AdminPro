# 🎨 Admin Dashboard - Analytics UI

A modern, responsive admin dashboard built with React and Recharts, featuring dynamic data visualization, theme switching, and comprehensive UI components.

## ✨ Features

### Core Features
- **📊 Interactive Charts** - Dynamic data visualization using Recharts library
  - Line charts for revenue and order trends
  - Bar charts for category-based sales
  - Area charts for website traffic analysis
  
- **🎯 Sidebar Navigation** - Fully functional sidebar with:
  - Multiple menu items (Dashboard, Analytics, Users, Products, Orders, Revenue, Settings)
  - Active state highlighting
  - Responsive collapse/expand functionality
  - User profile section
  
- **🌓 Dark/Light Mode Toggle** - Seamless theme switching
  - Smooth transitions between themes
  - Persistent styling across all components
  - Eye-friendly color schemes
  
- **📋 Data Table** - Advanced table features:
  - Sorting functionality for all columns
  - Pagination (5 items per page)
  - Status badges (Completed, Pending, Cancelled)
  - Action buttons (View, Edit, Delete)
  - Responsive design
  
- **📈 Reusable Card Components** - Stats cards displaying:
  - Total Revenue with percentage change
  - Total Users with growth metrics
  - Total Orders with trend indicators
  - Conversion Rate statistics
  
- **📱 Responsive Layout** - Built with CSS Grid and Flexbox:
  - Mobile-first approach
  - Tablet and desktop optimized
  - Collapsible sidebar for mobile devices
  - Adaptive charts and tables

### Additional Features
- **🔍 Search Bar** - Global search functionality in header
- **🔔 Notifications** - Notification indicator with badge count
- **📤 Export Button** - Data export functionality
- **🎨 Modern UI/UX** - Inspired by Stripe and Google Analytics
- **⚡ Fast Performance** - Optimized with Vite build tool

## 🛠️ Technologies Used

- **React 18.2.0** - UI library
- **Recharts 2.10.3** - Chart library for data visualization
- **Vite 5.0.8** - Build tool and dev server
- **CSS Grid & Flexbox** - Layout systems
- **Modern JavaScript (ES6+)** - Latest JavaScript features

## 📦 Project Structure

```
admin-dashboard/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx          # Sidebar navigation component
│   │   ├── Sidebar.css
│   │   ├── Header.jsx           # Header with search and theme toggle
│   │   ├── Header.css
│   │   ├── StatsCards.jsx       # Statistics cards component
│   │   ├── StatsCards.css
│   │   ├── Charts.jsx           # Data visualization charts
│   │   ├── Charts.css
│   │   ├── DataTable.jsx        # Table with sorting & pagination
│   │   └── DataTable.css
│   ├── App.jsx                  # Main application component
│   ├── App.css                  # Global styles and theme
│   ├── index.js                 # React entry point
│   └── index.css                # Base CSS reset
├── index.html                   # HTML entry point
├── package.json                 # Dependencies and scripts
├── vite.config.js              # Vite configuration
└── README.md                    # This file
```

## 📝 Usage Guide

### Theme Switching
- Click the sun/moon icon (☀️/🌙) in the header to toggle between light and dark modes
- The theme applies instantly across all components

### Sidebar Navigation
- Click the hamburger menu (☰) to collapse/expand the sidebar
- Click any menu item to navigate (simulated navigation with active states)
- On mobile, the sidebar appears as an overlay

### Data Table Features
- **Sorting**: Click on any column header to sort (ascending/descending)
- **Pagination**: Use the pagination controls at the bottom to navigate pages
- **Actions**: Click the eye (👁️), edit (✏️), or delete (🗑️) icons for actions

### Charts Interaction
- Hover over chart elements to see detailed tooltips
- Use the dropdown filters to change data views
- Charts automatically adjust to screen size

## 🎨 Customization

### Changing Colors
Edit the color values in:
- `src/App.css` - Theme colors
- `src/components/Sidebar.css` - Sidebar gradient
- `src/components/Charts.jsx` - Chart colors

### Adding New Menu Items
In `src/components/Sidebar.jsx`, add items to the `menuItems` array:

```javascript
{ id: 'newpage', icon: '🆕', label: 'New Page' }
```

### Modifying Chart Data
Update the data arrays in `src/components/Charts.jsx`:
- `revenueData` - Revenue and orders
- `salesData` - Category sales
- `trafficData` - Website traffic

### Adding Table Rows
Modify the `initialData` array in `src/components/DataTable.jsx`

## 📊 Component Descriptions

### App.jsx
Main application component managing:
- Dark mode state
- Sidebar open/close state
- Component composition

### Sidebar
- Responsive navigation menu
- Active state management
- User profile display
- Mobile overlay functionality

### Header
- Search functionality
- Notification indicator
- Theme toggle button
- Mobile menu trigger

### StatsCards
- Displays key metrics
- Color-coded icons
- Positive/negative change indicators
- Responsive grid layout

### Charts
- Line chart for revenue trends
- Bar chart for category analysis
- Area chart for traffic visualization
- Responsive containers

### DataTable
- Sortable columns
- Pagination controls
- Status badges
- Action buttons
- Mobile-responsive

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📱 Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: 481px - 768px
- **Desktop**: > 768px

## 🤝 Resume Points

Perfect for your resume/portfolio:

✅ **Admin Dashboard UI (React + Recharts)**
- Designed an interactive admin dashboard with dynamic data visualization
- Implemented reusable UI components and chart integrations
- Built responsive layout using CSS Grid and Flexbox
- Added theme switching (Dark/Light mode)

## 📄 License

This project is created for educational and portfolio purposes.

## 🙏 Acknowledgments

- Inspired by Stripe Dashboard and Google Analytics
- Icons from Unicode Emoji
- Charts powered by Recharts

---

