# Finance Dashboard

A modern, responsive financial management dashboard built with React and powered by Redux for state management. Track transactions, visualize financial data, and gain valuable insights into your finances.

![Finance Dashboard](./public/favicon.svg)

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd finance-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

6. **Run linting**
   ```bash
   npm run lint
   ```

---

## 📋 Overview of Approach

The Finance Dashboard follows a modern, **component-based architecture** with centralized state management:

### Architecture Principles

- **Component-Driven**: Modular, reusable React components for each feature (Dashboard, Transactions, Insights, Header)
- **Centralized State Management**: Redux Toolkit manages three core slices:
  - `transactionSlice`: Handles all transaction data and operations
  - `themeSlice`: Manages light/dark theme toggling
  - `roleSlice`: Manages user role-based functionality

- **Responsive Design**: Tailwind CSS ensures responsive layouts across all device sizes
- **Data Visualization**: Recharts provides interactive charts for financial insights

### Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 19** | UI framework and component library |
| **Vite** | Lightning-fast build tool and dev server |
| **Redux Toolkit** | Predictable state management |
| **React Router** | Client-side navigation between pages |
| **Recharts** | Interactive data visualization |
| **Tailwind CSS** | Utility-first CSS styling |

---

## ✨ Features

### 🏠 Dashboard
- **Visual Overview**: Interactive charts displaying financial trends and data distribution
- **Date Filtering**: Filter transactions by date range to analyze specific periods
- **Responsive Charts**: Line charts and pie charts that adapt to screen size
- **Theme Support**: View charts in dark or light mode based on preference

### 💳 Transactions
- **Transaction Management**: Complete transaction history and management
- **Detailed Records**: View all financial transactions with relevant details
- **Dynamic Filtering**: Filter and sort transactions based on various criteria

### 📊 Insights
- **Analytics**: Deep insights into spending patterns and financial trends
- **Statistical Analysis**: Generate reports and analytics from transaction data
- **Performance Metrics**: Monitor key financial performance indicators

### 💾 Data Export
- **Multiple Formats**: Export transaction data to CSV and JSON formats
- **Easy Sharing**: Download reports for external analysis and sharing
- **Data Portability**: Move your financial data across different platforms

### 🎨 User Interface
- **Dark/Light Theme**: Toggle between dark and light modes for comfortable viewing
- **Responsive Navigation**: Header navigation with routing to different sections
- **Responsive Layout**: Optimized user experience on desktop, tablet, and mobile devices

---

## 📁 Project Structure

```
finance-dashboard/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx      # Main dashboard with charts and filters
│   │   ├── Header.jsx          # Navigation header
│   │   ├── Transactions.jsx    # Transaction management page
│   │   └── Insights.jsx        # Analytics and insights page
│   ├── store/
│   │   ├── index.js            # Redux store configuration
│   │   ├── transactionSlice.js # Transaction state management
│   │   ├── roleSlice.js        # Role-based state
│   │   └── themeSlice.js       # Theme state management
│   ├── App.jsx                 # Main app component with routing
│   ├── main.jsx                # React entry point
│   └── App.css                 # Global styles
├── public/                     # Static assets
├── index.html                  # HTML template
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── eslint.config.js            # ESLint configuration
└── package.json                # Project dependencies
```

---

## 🔗 Routing

The application uses React Router with the following routes:

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Dashboard | Main financial overview with charts |
| `/transactions` | Transactions | Complete transaction history |
| `/insights` | Insights | Financial analytics and insights |

---

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build optimized production bundle
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

### Code Quality

ESLint is configured to maintain code quality. Run linting before committing:
```bash
npm run lint
```

---

## 📦 Key Dependencies

- **@reduxjs/toolkit**: Modern Redux with simplified API
- **react-redux**: React bindings for Redux
- **react-router-dom**: Client-side routing
- **recharts**: Composable React components for charts
- **tailwindcss**: Utility-first CSS framework

---

## 🎯 Future Enhancements

- User authentication and database integration
- Real-time transaction updates
- Advanced filtering and search capabilities
- Budget tracking and alerts
- Multi-user support with role-based access control

---

## 📄 License

This project is open source and available under the MIT License.

---

## 💬 Support

For issues, questions, or suggestions, please create an issue in the repository.
