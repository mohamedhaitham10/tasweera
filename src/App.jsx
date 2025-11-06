import React, { useState, useMemo, useEffect } from 'react';
import { 
  Users, 
  User, 
  Building, 
  Target, 
  DollarSign, 
  PieChart, 
  Plus, 
  ChevronDown, 
  ChevronUp, 
  ChevronRight, 
  KeyRound, 
  Eye, 
  EyeOff,
  LogOut,
  ArrowLeft,
  FileDown,
  UserPlus,
  Home,
  FileText,
  Trash2,
  XCircle,
  AlertCircle // For delete warnings
} from 'lucide-react';

/* --- Error Boundary --- */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-red-100 text-red-700 p-8 font-sans">
          <h1 className="text-2xl font-bold mb-4">Something went wrong.</h1>
          <p className="mb-4">An unexpected error occurred. Please try refreshing the application.</p>
          <pre className="text-sm bg-white p-4 rounded-lg shadow-inner max-w-full overflow-auto">
            {this.state.error && this.state.error.toString()}
          </pre>
        </div>
      );
    }
    return this.props.children;
  }
}

/* --- Initial Data Setup --- */

const SALES_PACKAGES = [
  { id: "p1", photos: 1, price: 80 },
  { id: "p3", photos: 3, price: 200 },
  { id: "p5", photos: 5, price: 320 },
  { id: "p12", photos: 12, price: 640 },
  { id: "p20", photos: 20, price: 960 },
  { id: "p30", photos: 30, price: 1320 },
  { id: "p40", photos: 40, price: 1680 },
  { id: "p65", photos: 65, price: 2480 },
  { id: "p80", photos: 80, price: 2720 },
];

// ***MODIFIED***: Now initial state for a state variable
const INITIAL_BRANCHES = {
  "b1": { id: "b1", name: "autovrooom el obour" },
  "b2": { id: "b2", name: "autovrooom el tagamoa" },
  "b3": { id: "b3", name: "trapped" },
  "b4": { id: "b4", name: "bunker" },
  "b5": { id: "b5", name: "bounce" },
  "b6": { id: "b6", name: "rush hub" },
  "b7": { id: "b7", name: "airzone p90" },
  "b8": { id: "b8", name: "airzone trivium" },
  "b9": { id: "b9", name: "inlane dokki" },
  "b10": { id: "b10", name: "galactic" },
  // Note: 'inlane tagamo3' is unassigned as per SRS
};

const INITIAL_USERS = {
  "u1": { id: "u1", name: "Owner", role: "Owner", pin: "9999", managedBranches: [] },
  "u2": { id: "u2", name: "Fady", role: "Manager", pin: "1001", managedBranches: ["b1", "b2"] },
  "u3": { id: "u3", name: "Sondos", role: "Manager", pin: "1002", managedBranches: ["b3", "b4", "b5"] },
  "u4": { id: "u4", name: "Ann", role: "Manager", pin: "1003", managedBranches: ["b6"] },
  "u5": { id: "u5", name: "Abdelsalam", role: "Manager", pin: "1004", managedBranches: ["b7", "b8", "b9", "b10"] },
  
  // --- Fady's Team ---
  // b1: autovrooom el obour
  "u6": { id: "u6", name: "Supervisor B1", role: "Supervisor", pin: "1111", branch: "b1", target: 800 }, // Supervisors now have a target
  "u7": { id: "u7", name: "Agent B1-1", role: "Agent", pin: "1112", branch: "b1", target: 800 },
  "u8": { id: "u8", name: "Agent B1-2", role: "Agent", pin: "1113", branch: "b1", target: 800 },
  "u9": { id: "u9", name: "Agent B1-3", role: "Agent", pin: "1114", branch: "b1", target: 800 },
  "u10": { id: "u10", name: "Agent B1-4", role: "Agent", pin: "1115", branch: "b1", target: 800 },
  // b2: autovrooom el tagamoa
  "u11": { id: "u11", name: "Supervisor B2", role: "Supervisor", pin: "2111", branch: "b2", target: 800 },
  "u12": { id: "u12", name: "Agent B2-1", role: "Agent", pin: "2112", branch: "b2", target: 800 },
  "u13": { id: "u13", name: "Agent B2-2", role: "Agent", pin: "2113", branch: "b2", target: 800 },
  "u14": { id: "u14", name: "Agent B2-3", role: "Agent", pin: "2114", branch: "b2", target: 800 },
  "u15": { id: "u15", name: "Agent B2-4", role: "Agent", pin: "2115", branch: "b2", target: 800 },

  // --- Sondos's Team ---
  // b3: trapped
  "u16": { id: "u16", name: "Supervisor B3", role: "Supervisor", pin: "3111", branch: "b3", target: 800 },
  "u17": { id: "u17", name: "Agent B3-1", role: "Agent", pin: "3112", branch: "b3", target: 800 },
  "u18": { id: "u18", name: "Agent B3-2", role: "Agent", pin: "3113", branch: "b3", target: 800 },
  "u19": { id: "u19", name: "Agent B3-3", role: "Agent", pin: "3114", branch: "b3", target: 800 },
  "u20": { id: "u20", name: "Agent B3-4", role: "Agent", pin: "3115", branch: "b3", target: 800 },
  // b4: bunker
  "u21": { id: "u21", name: "Supervisor B4", role: "Supervisor", pin: "4111", branch: "b4", target: 800 },
  "u22": { id: "u22", name: "Agent B4-1", role: "Agent", pin: "4112", branch: "b4", target: 800 },
  "u23": { id: "u23", name: "Agent B4-2", role: "Agent", pin: "4113", branch: "b4", target: 800 },
  "u24": { id: "u24", name: "Agent B4-3", role: "Agent", pin: "4114", branch: "b4", target: 800 },
  "u25": { id: "u25", name: "Agent B4-4", role: "Agent", pin: "4115", branch: "b4", target: 800 },
  // b5: bounce
  "u26": { id: "u26", name: "Supervisor B5", role: "Supervisor", pin: "5111", branch: "b5", target: 800 },
  "u27": { id: "u27", name: "Agent B5-1", role: "Agent", pin: "5112", branch: "b5", target: 800 },
  "u28": { id: "u28", name: "Agent B5-2", role: "Agent", pin: "5113", branch: "b5", target: 800 },
  "u29": { id: "u29", name: "Agent B5-3", role: "Agent", pin: "5114", branch: "b5", target: 800 },
  "u30": { id: "u30", name: "Agent B5-4", role: "Agent", pin: "5115", branch: "b5", target: 800 },

  // --- Ann's Team ---
  // b6: rush hub
  "u31": { id: "u31", name: "Supervisor B6", role: "Supervisor", pin: "6111", branch: "b6", target: 800 },
  "u32": { id: "u32", name: "Agent B6-1", role: "Agent", pin: "6112", branch: "b6", target: 800 },
  "u33": { id: "u33", name: "Agent B6-2", role: "Agent", pin: "6113", branch: "b6", target: 800 },
  "u34": { id: "u34", name: "Agent B6-3", role: "Agent", pin: "6114", branch: "b6", target: 800 },
  "u35": { id: "u35", name: "Agent B6-4", role: "Agent", pin: "6115", branch: "b6", target: 800 },

  // --- Abdelsalam's Team ---
  // b7: airzone p90
  "u36": { id: "u36", name: "Supervisor B7", role: "Supervisor", pin: "7111", branch: "b7", target: 800 },
  "u37": { id: "u37", name: "Agent B7-1", role: "Agent", pin: "7112", branch: "b7", target: 800 },
  "u38": { id: "u38", name: "Agent B7-2", role: "Agent", pin: "7113", branch: "b7", target: 800 },
  "u39": { id: "u39", name: "Agent B7-3", role: "Agent", pin: "7114", branch: "b7", target: 800 },
  "u40": { id: "u40", name: "Agent B7-4", role: "Agent", pin: "7115", branch: "b7", target: 800 },
  // b8: airzone trivium
  "u41": { id: "u41", name: "Supervisor B8", role: "Supervisor", pin: "8111", branch: "b8", target: 800 },
  "u42": { id: "u42", name: "Agent B8-1", role: "Agent", pin: "8112", branch: "b8", target: 800 },
  "u43": { id: "u43", name: "Agent B8-2", role: "Agent", pin: "8113", branch: "b8", target: 800 },
  "u44": { id: "u44", name: "Agent B8-3", role: "Agent", pin: "8114", branch: "b8", target: 800 },
  "u45": { id: "u45", name: "Agent B8-4", role: "Agent", pin: "8115", branch: "b8", target: 800 },
  // b9: inlane dokki
  "u46": { id: "u46", name: "Supervisor B9", role: "Supervisor", pin: "9111", branch: "b9", target: 800 },
  "u47": { id: "u47", name: "Agent B9-1", role: "Agent", pin: "9112", branch: "b9", target: 800 },
  "u48": { id: "u48", name: "Agent B9-2", role: "Agent", pin: "9113", branch: "b9", target: 800 },
  "u49": { id: "u49", name: "Agent B9-3", role: "Agent", pin: "9114", branch: "b9", target: 800 },
  "u50": { id: "u50", name: "Agent B9-4", role: "Agent", pin: "9115", branch: "b9", target: 800 },
  // b10: galactic
  "u51": { id: "u51", name: "Supervisor B10", role: "Supervisor", pin: "1011", branch: "b10", target: 800 },
  "u52": { id: "u52", name: "Agent B10-1", role: "Agent", pin: "1012", branch: "b10", target: 800 },
  "u53": { id: "u53", name: "Agent B10-2", role: "Agent", pin: "1013", branch: "b10", target: 800 },
  "u54": { id: "u54", name: "Agent B10-3", role: "Agent", pin: "1014", branch: "b10", target: 800 },
  "u55": { id: "u55", name: "Agent B10-4", role: "Agent", pin: "1015", branch: "b10", target: 800 },
};

// Mock data for sales and customers
// ***MODIFIED*** to support multiple packages and totals
const MOCK_SALES = [
  // Fady's Team
  { id: "s1", agentId: "u7", packageIds: ["p12"], totalPhotos: 12, totalPrice: 640, smallPhotos: 10, largePhotos: 2, customerName: "Ahmed Ali", customerPhone: "0123456789", customerAge: 30, customerGender: "Male", date: "2025-11-01T10:00:00Z" },
  { id: "s2", agentId: "u8", packageIds: ["p20"], totalPhotos: 20, totalPrice: 960, smallPhotos: 15, largePhotos: 5, customerName: "Sara Ibrahim", customerPhone: "0109876543", customerAge: 25, customerGender: "Female", date: "2025-11-01T11:00:00Z" },
  { id: "s3", agentId: "u7", packageIds: ["p80"], totalPhotos: 80, totalPrice: 2720, smallPhotos: 50, largePhotos: 30, customerName: "Mark Adel", customerPhone: "0111223344", customerAge: 42, customerGender: "Male", date: "2025-11-02T14:00:00Z" },
  // Sondos's Team
  { id: "s4", agentId: "u17", packageIds: ["p5"], totalPhotos: 5, totalPrice: 320, smallPhotos: 5, largePhotos: 0, customerName: "Lina Hassan", customerPhone: "0155667788", customerAge: 19, customerGender: "Female", date: "2025-11-01T15:00:00Z" },
  // Ann's Team
  { id: "s5", agentId: "u32", packageIds: ["p65"], totalPhotos: 65, totalPrice: 2480, smallPhotos: 40, largePhotos: 25, customerName: "Youssef Tarek", customerPhone: "0122334455", customerAge: 35, customerGender: "Male", date: "2025-11-03T12:00:00Z" },
  // Abdelsalam's Team
  { id: "s6", agentId: "u37", packageIds: ["p30"], totalPhotos: 30, totalPrice: 1320, smallPhotos: 20, largePhotos: 10, customerName: "Fatima Gad", customerPhone: "0100112233", customerAge: 28, customerGender: "Female", date: "2025-11-02T18:00:00Z" },
  { id: "s7", agentId: "u42", packageIds: ["p40"], totalPhotos: 40, totalPrice: 1680, smallPhotos: 30, largePhotos: 10, customerName: "Omar Sherif", customerPhone: "0114556677", customerAge: 50, customerGender: "Male", date: "2025-11-03T20:00:00Z" },
];

const MOCK_CUSTOMERS = MOCK_SALES.map(sale => ({
  id: `c-${sale.id}`,
  name: sale.customerName,
  phone: sale.customerPhone,
  age: sale.customerAge,
  gender: sale.customerGender,
  agentId: sale.agentId,
  branch: INITIAL_USERS[sale.agentId]?.branch, // Added safety check
}));


/* --- Core Logic Functions --- */

/**
 * Calculates commission for a single agent based on their total photos sold.
 * @param {number} totalPhotos - The total number of photos sold by the agent.
 * @param {number} target - The agent's target (e.g., 800).
 * @returns {number} The calculated commission in EGP.
 */
const calculateCommission = (totalPhotos, target = 800) => {
  const baseRate = 6;
  const bonusRate = 12;

  if (totalPhotos <= target) {
    return totalPhotos * baseRate;
  } else {
    const basePhotos = target;
    const bonusPhotos = totalPhotos - target;
    return (basePhotos * baseRate) + (bonusPhotos * bonusRate);
  }
};

/**
 * Calculates total paper usage for a set of sales.
 * @param {Array} sales - An array of sale objects.
 * @returns {number} The total paper units used.
 */
const calculatePaperUsage = (sales) => {
  return sales.reduce((total, sale) => {
    const smallPaper = (sale.smallPhotos || 0) / 2;
    const largePaper = sale.largePhotos || 0;
    return total + smallPaper + largePaper;
  }, 0);
};

/* --- Data Hooks (Simulating Database) --- */

// These hooks simulate fetching and updating data from a database.
// In a real app, this would be replaced with Firestore, Redux, or Zustand.

const useMockDatabase = () => {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [sales, setSales] = useState(MOCK_SALES);
  const [customers, setCustomers] = useState(MOCK_CUSTOMERS);
  // ***NEW***: Branches are now stateful
  const [branches, setBranches] = useState(INITIAL_BRANCHES);
  
  // Memoize allUsers for performance
  const allUsers = useMemo(() => Object.values(users), [users]);
  const allBranches = useMemo(() => Object.values(branches), [branches]);

  // ***MODIFIED*** to accept multiple packages
  // Function to add a new sale
  const createSale = (saleData) => {
    // saleData contains: agentId, customer data, paper usage, and packageIds (array)
    const newSaleId = `s${sales.length + 1}`;
    
    // Calculate totals from the packages
    const packages = saleData.packageIds.map(id => SALES_PACKAGES.find(p => p.id === id));
    const totalPrice = packages.reduce((sum, p) => sum + p.price, 0);
    const totalPhotos = packages.reduce((sum, p) => sum + p.photos, 0);

    const newSale = {
      ...saleData, // Contains customer, agentId, paper data
      id: newSaleId,
      packageIds: saleData.packageIds, // Array of package IDs
      totalPhotos: totalPhotos, // Summed total photos
      totalPrice: totalPrice, // Summed total price
      date: new Date().toISOString(),
    };
    
    const newCustomer = {
      id: `c-${newSaleId}`,
      name: saleData.customerName,
      phone: saleData.customerPhone,
      age: saleData.customerAge,
      gender: saleData.customerGender,
      agentId: saleData.agentId,
      branch: users[saleData.agentId].branch,
    };

    setSales(prevSales => [...prevSales, newSale]);
    setCustomers(prevCustomers => [...prevCustomers, newCustomer]);
    
    // Simulate instant receipt generation
    console.log("New Sale Created (Receipt):", newSale);
    return newSale;
  };

  // Function to add a new user (Agent/Supervisor)
  const createUser = (userData) => {
    const newUserId = `u${Object.keys(users).length + 1}`;
    const newUser = {
      ...userData,
      id: newUserId,
      target: (userData.role === 'Agent' || userData.role === 'Supervisor') ? (userData.target || 800) : undefined, // Supervisors also get a target
    };
    setUsers(prevUsers => ({ ...prevUsers, [newUserId]: newUser }));
    console.log("New User Created:", newUser);
    return newUser;
  };
  
  // Function to add a new Manager
  const createManager = (userData) => {
    const newUserId = `u${Object.keys(users).length + 1}`;
    const newUser = {
      ...userData,
      id: newUserId,
      role: 'Manager',
    };
    setUsers(prevUsers => ({ ...prevUsers, [newUserId]: newUser }));
    console.log("New Manager Created:", newUser);
    return newUser;
  };

  // ***NEW*** function to delete a user
  const deleteUser = (userId) => {
    setUsers(prevUsers => {
      const newUsers = { ...prevUsers };
      delete newUsers[userId];
      console.log(`User ${userId} deleted`);
      return newUsers;
    });
    // Note: In a real app, you might want to handle what happens to
    // sales/customers associated with this user (e.g., set agentId to null)
  };

  // Function to update a user's PIN
  const updateUserPin = (userId, newPin) => {
    setUsers(prevUsers => ({
      ...prevUsers,
      [userId]: { ...prevUsers[userId], pin: newPin }
    }));
    console.log(`PIN updated for ${users[userId].name}`);
  };

  // ***NEW*** function to update a user's target
  const updateUserTarget = (userId, newTarget) => {
    setUsers(prevUsers => ({
      ...prevUsers,
      [userId]: { ...prevUsers[userId], target: parseInt(newTarget) || 800 } // Ensure target is a number
    }));
    console.log(`Target updated for ${users[userId].name}`);
  };

  // ***NEW*** function to create a branch
  const createBranch = (branchName) => {
    const newBranchId = `b${Object.keys(branches).length + 1}`;
    const newBranch = { id: newBranchId, name: branchName };
    setBranches(prevBranches => ({ ...prevBranches, [newBranchId]: newBranch }));
    console.log("New Branch Created:", newBranch);
    return newBranch;
  };

  // ***NEW*** function to delete a branch (with safety check)
  const deleteBranch = (branchId) => {
    // Check if any manager is assigned
    const isManaged = allUsers.some(u => u.role === 'Manager' && u.managedBranches.includes(branchId));
    // Check if any staff is assigned
    const hasStaff = allUsers.some(u => u.branch === branchId);
    
    if (isManaged || hasStaff) {
      console.error(`Cannot delete branch ${branchId}, it is still assigned.`);
      return false; // Deletion failed
    }
    
    setBranches(prevBranches => {
      const newBranches = { ...prevBranches };
      delete newBranches[branchId];
      console.log(`Branch ${branchId} deleted`);
      return newBranches;
    });
    return true; // Deletion successful
  };

  // ***NEW*** function to start a new month (clear sales)
  const startNewMonth = () => {
    setSales([]);
    // Note: setCustomers([]) is NOT called, preserving customer data
    console.log("New Month Started: All sales and commissions cleared.");
  };


  return { 
    users, 
    sales, 
    customers, 
    branches, // <-- Use state variable
    packages: SALES_PACKAGES,
    createSale,
    createUser,
    createManager,
    deleteUser,
    updateUserPin,
    updateUserTarget, // <-- new
    createBranch, // <-- new
    deleteBranch, // <-- new
    startNewMonth, // <-- new
    allUsers: allUsers, // <-- Use memoized value
    allBranches: allBranches, // <-- Use memoized value
    allSales: Object.values(sales),
    allCustomers: Object.values(customers),
  };
};

/* --- UI Components --- */

// --- Layout Components ---

const AppHeader = ({ user, onLogout }) => (
  <header className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white p-4 flex justify-between items-center shadow-md sticky top-0 z-30">
    <div className="flex items-center space-x-3">
      <div className="p-2 bg-white/20 rounded-lg">
        <PieChart className="w-6 h-6" />
      </div>
      <h1 className="text-2xl font-bold tracking-tight">Tasweera</h1>
    </div>
    <div className="flex items-center space-x-4">
      <span className="text-sm text-indigo-100 hidden sm:block">
        Welcome, <span className="font-semibold text-white">{user.name}</span> ({user.role})
      </span>
      <button
        onClick={onLogout}
        className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 text-white py-2 px-4 rounded-lg transition duration-200"
      >
        <LogOut className="w-5 h-5" />
        <span className="font-medium">Logout</span>
      </button>
    </div>
  </header>
);

const StatCard = ({ title, value, icon, color = 'indigo' }) => {
  const colors = {
    indigo: 'text-indigo-600 bg-indigo-100',
    green: 'text-green-600 bg-green-100',
    red: 'text-red-600 bg-red-100',
    blue: 'text-blue-600 bg-blue-100',
    yellow: 'text-yellow-600 bg-yellow-100',
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300 group">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">{title}</p>
          <p className="text-3xl font-bold text-gray-800">{value}</p>
        </div>
        <div className={`p-4 rounded-full ${colors[color]} transition-colors duration-300`}>
          {React.cloneElement(icon, { className: 'w-6 h-6' })}
        </div>
      </div>
    </div>
  );
};

// --- Page Components ---

const LoginPage = ({ onLogin, error }) => {
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(pin);
    setPin('');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4">
      <div className="w-full max-w-sm p-8 bg-white rounded-2xl shadow-2xl border border-gray-200">
        <div className="flex flex-col items-center mb-6">
          <div className="p-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full mb-4 shadow-lg">
            <PieChart className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Tasweera</h1>
          <p className="text-gray-500">Internal Management System</p>
        </div>

        {error && (
          <div className="mb-4 text-center bg-red-100 text-red-700 p-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="pin" className="block text-sm font-medium text-gray-600 mb-2">
              Enter Your 4-Digit PIN
            </label>
            <div className="relative">
              <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                id="pin"
                type={showPin ? 'text' : 'password'}
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/[^0-9]/g, '').slice(0, 4))}
                maxLength="4"
                className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                autoComplete="off"
              />
              <button
                type="button"
                onClick={() => setShowPin(!showPin)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPin ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          <button
            type="submit"
            disabled={pin.length !== 4}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-4 rounded-lg font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

const DashboardPage = ({ user, db, onNavigate, onLogout }) => {
  const [view, setView] = useState('dashboard');
  
  // This state is for Owner/Manager drilldown
  const [selectedManagerId, setSelectedManagerId] = useState(null);
  const [selectedBranchId, setSelectedBranchId] = useState(null);

  const navigate = (newView, branchId = null, managerId = null) => {
    setView(newView);
    setSelectedBranchId(branchId);
    setSelectedManagerId(managerId);
  };

  const goBack = () => {
    if (selectedBranchId) {
      // If viewing a branch, go back to manager (if owner) or main dash (if manager)
      setSelectedBranchId(null);
      // Don't reset managerId if we are an owner, so we return to manager summary
      if (user.role === 'Manager') {
           setSelectedManagerId(null);
      }
    } else if (selectedManagerId) {
      // If viewing a manager (as Owner), go back to owner main dash
      setSelectedManagerId(null);
    }
  };

  const renderBreadcrumbs = () => {
    let paths = [{ name: 'Dashboard', view: 'dashboard' }];

    if (user.role === 'Owner') {
      if (selectedManagerId) {
        const manager = db.users[selectedManagerId];
        paths.push({ name: manager.name, view: 'dashboard', managerId: manager.id });
      }
      if (selectedBranchId) {
        const branch = db.branches[selectedBranchId];
        paths.push({ name: branch.name, view: 'dashboard', branchId: selectedBranchId });
      }
    }
    
    if (user.role === 'Manager' && selectedBranchId) {
      const branch = db.branches[selectedBranchId];
      paths.push({ name: branch.name, view: 'dashboard', branchId: selectedBranchId });
    }

    return (
      <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-6">
        {paths.map((path, index) => (
          <React.Fragment key={path.name}>
            {index > 0 && <ChevronRight className="w-4 h-4 text-gray-400" />}
            <span 
              className={index === paths.length - 1 ? "font-semibold text-gray-700" : "hover:underline cursor-pointer hover:text-gray-700"}
              onClick={() => navigate(path.view, path.branchId, path.managerId)}
            >
              {path.name}
            </span>
          </React.Fragment>
        ))}
      </nav>
    );
  };

  const renderContent = () => {
    // --- Standard Views (Customers, Agents, Change PIN) ---
    if (view === 'customers') {
      return <CustomerListPage user={user} db={db} />;
    }
    if (view === 'agents') {
      return <AgentListPage db={db} />;
    }
    if (view === 'changePin') {
      return <ChangePinPage user={user} onPinUpdate={db.updateUserPin} onDone={() => setView('dashboard')} />;
    }
    if (view === 'addStaff' && user.role === 'Manager') {
      // Renamed AddStaffPage to ManageStaffPage
      return <ManageStaffPage user={user} db={db} onDone={() => setView('dashboard')} />;
    }
    if (view === 'addManager' && user.role === 'Owner') {
      return <AddManagerPage db={db} onDone={() => setView('dashboard')} />;
    }
    // ***NEW***
    if (view === 'addBranch' && user.role === 'Owner') {
      return <AddBranchPage db={db} onDone={() => setView('dashboard')} />;
    }
    if (view === 'newSale' && (user.role === 'Agent' || user.role === 'Supervisor')) { // <-- MODIFIED
      return <NewSalePage user={user} db={db} onSaleComplete={() => setView('dashboard')} />;
    }

    // --- Role-Specific Dashboard Views ---
    
    // If a branch is selected (by Owner or Manager), show Supervisor view
    if (selectedBranchId) {
      const branch = db.branches[selectedBranchId];
      // Find supervisor for this branch
      const supervisor = db.allUsers.find(u => u.role === 'Supervisor' && u.branch === selectedBranchId);
      return <SupervisorDashboard user={supervisor || { name: `Branch ${branch.name}`, role: 'Supervisor', branch: branch.id }} db={db} isDrilldown={true} isOwnerView={user.role === 'Owner'} />;
    }
    
    // If an owner selects a manager, show manager summary
    if (user.role === 'Owner' && selectedManagerId) {
       const manager = db.users[selectedManagerId];
       if (!manager) {
         // This should not happen, but good to check
         console.error("Manager not found!");
         goBack();
         return null;
       }
       return <OwnerManagerSummary manager={manager} db={db} onBranchClick={(branchId) => navigate('dashboard', branchId)} />;
    }

    // --- Main Dashboards by Role ---
    switch (user.role) {
      case 'Agent':
        return <AgentDashboard user={user} db={db} onNewSale={() => setView('newSale')} />;
      case 'Supervisor':
        // ***MODIFIED***: Pass onNewSale to SupervisorDashboard
        return <SupervisorDashboard user={user} db={db} onNewSale={() => setView('newSale')} />;
      case 'Manager':
        return <ManagerDashboard user={user} db={db} onBranchClick={(branchId) => navigate('dashboard', branchId)} />;
      case 'Owner':
        return <OwnerDashboard user={user} db={db} onManagerClick={(managerId) => navigate('dashboard', null, managerId)} />;
      default:
        return <div>Unknown role</div>;
    }
  };
  
  const getMenuOptions = () => {
    const commonOptions = [
      { name: 'Dashboard', icon: <Home className="w-5 h-5" />, view: 'dashboard' },
      { name: 'Customers', icon: <Users className="w-5 h-5" />, view: 'customers' },
      { name: 'Agents', icon: <User className="w-5 h-5" />, view: 'agents' },
      { name: 'Change PIN', icon: <KeyRound className="w-5 h-5" />, view: 'changePin' },
    ];
    
    if (user.role === 'Manager') {
      return [
        ...commonOptions.slice(0, 1), // Dashboard
        { name: 'Manage Staff', icon: <UserPlus className="w-5 h-5" />, view: 'addStaff' }, // Renamed
        ...commonOptions.slice(1), // Customers, Agents, Change PIN
      ];
    }
    if (user.role === 'Owner') {
       return [
        ...commonOptions.slice(0, 1), // Dashboard
        { name: 'Add/Remove Managers', icon: <UserPlus className="w-5 h-5" />, view: 'addManager' },
        // ***NEW***
        { name: 'Add/Remove Branch', icon: <Building className="w-5 h-5" />, view: 'addBranch' },
        ...commonOptions.slice(1), // Customers, Agents, Change PIN
      ];
    }
    // Agent and Supervisor get the same common options
    return commonOptions;
  };
  
  const menuOptions = getMenuOptions();

  return (
    <div className="min-h-screen flex font-sans">
      {/* Sidebar */}
      <nav className="w-64 bg-white shadow-xl flex-shrink-0 hidden md:flex flex-col z-10">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-800">{user.name}</h2>
          <p className="text-sm text-gray-500">{user.role}</p>
        </div>
        <ul className="flex-1 p-3 space-y-1">
          {menuOptions.map(option => (
            <li key={option.name}>
              <button
                onClick={() => navigate(option.view)}
                className={`flex items-center space-x-3 w-full text-left p-3 rounded-lg transition-all duration-200 group ${
                  view === option.view && !selectedBranchId && !selectedManagerId
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-md'
                    : 'text-gray-600 hover:bg-indigo-50 hover:text-indigo-600'
                }`}
              >
                {React.cloneElement(option.icon, { 
                  className: `w-5 h-5 ${
                    view === option.view && !selectedBranchId && !selectedManagerId
                    ? 'text-white'
                    : 'text-gray-400 group-hover:text-indigo-600'
                  }`
                })}
                <span className="flex-1">{option.name}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="p-3 border-t border-gray-200">
          <button
            onClick={onLogout}
            className="flex items-center space-x-3 w-full text-left p-3 rounded-lg text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors duration-200 group"
          >
            <LogOut className="w-5 h-5 text-gray-400 group-hover:text-red-600" />
            <span>Logout</span>
          </button>
        </div>
      </nav>
      
      {/* Main Area */}
      <div className="flex-1 flex flex-col bg-gray-50">
        <AppHeader user={user} onLogout={onLogout} />
        
        {/* Mobile Menu (Dropdown) */}
        <div className="p-4 md:hidden border-b border-gray-200 bg-white">
          <select 
            onChange={(e) => navigate(e.target.value)} 
            value={view}
            className="w-full p-3 border border-gray-300 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {menuOptions.map(option => (
               <option key={option.name} value={option.view}>{option.name}</option>
            ))}
          </select>
        </div>
        
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            { (selectedBranchId || selectedManagerId) && (
              <button onClick={goBack} className="flex items-center space-x-2 text-indigo-600 hover:text-indigo-800 font-semibold mb-4 group">
                <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
                <span>Back</span>
              </button>
            )}
            {renderBreadcrumbs()}
            <ErrorBoundary>
              {renderContent()}
            </ErrorBoundary>
          </div>
        </main>
      </div>
    </div>
  );
};

// --- Agent Role Components ---

const AgentDashboard = ({ user, db, onNewSale }) => {
  // Get sales for this agent (or supervisor acting as agent)
  const mySales = useMemo(() => db.allSales.filter(s => s.agentId === user.id), [db.allSales, user.id]);
  
  // ***MODIFIED*** to read new `totalPhotos` property from sale object
  // Calculate total photos
  const totalPhotos = useMemo(() => {
    return mySales.reduce((sum, sale) => sum + (sale.totalPhotos || 0), 0);
  }, [mySales]);
  
  // Calculate commission
  const commission = useMemo(() => calculateCommission(totalPhotos, user.target), [totalPhotos, user.target]);
  
  const target = user.target || 800;
  const targetPercent = target > 0 ? Math.min(100, (totalPhotos / target) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="My Total Pictures Sold" 
          value={totalPhotos}
          icon={<Users />}
          color="indigo"
        />
        <StatCard 
          title="My Commission Earned" 
          value={`${commission.toLocaleString()} EGP`}
          icon={<DollarSign />}
          color="green"
        />
        <StatCard 
          title="My Target" 
          value={`${target} Photos`}
          icon={<Target />}
          color="blue"
        />
      </div>
      
      {/* Target Progress Bar */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
        <div className="flex justify-between items-center mb-2">
          <span className="font-semibold text-gray-700">Target Progress</span>
          <span className="font-bold text-indigo-600">{targetPercent.toFixed(0)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-indigo-500 to-purple-500 h-4 rounded-full transition-all duration-500"
            style={{ width: `${targetPercent}%` }}
          ></div>
        </div>
      </div>
      
      {/* Create New Sale Button */}
      <button
        onClick={onNewSale}
        className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 px-6 rounded-lg font-bold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform transition-all duration-300 flex items-center justify-center space-x-2 text-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
      >
        <Plus className="w-6 h-6" />
        <span>Create New Sale</span>
      </button>
    </div>
  );
};

// ***MODIFIED*** to support multiple packages
const NewSalePage = ({ user, db, onSaleComplete }) => {
  const [step, setStep] = useState(1);
  const [selectedPackages, setSelectedPackages] = useState([]); // <-- Changed from object to array
  const [customerData, setCustomerData] = useState({ name: '', phone: '', age: '', gender: 'Male' });
  const [paperUsage, setPaperUsage] = useState({ small: '', large: '' });

  // --- NEW: Package cart functions ---
  const handleAddPackage = (pkg) => {
    setSelectedPackages(prev => [...prev, pkg]);
  };

  const handleRemovePackage = (index) => {
    setSelectedPackages(prev => prev.filter((_, i) => i !== index));
  };

  const cartTotal = useMemo(() => {
    return selectedPackages.reduce((sum, pkg) => sum + pkg.price, 0);
  }, [selectedPackages]);
  
  const cartPhotos = useMemo(() => {
    return selectedPackages.reduce((sum, pkg) => sum + pkg.photos, 0);
  }, [selectedPackages]);
  // ---

  const handleCustomerSubmit = (e) => {
    e.preventDefault();
    if (customerData.name && customerData.phone && customerData.age) {
      setStep(3);
    }
  };
  
  const handlePaperSubmit = (e) => {
    e.preventDefault();
    setStep(4);
  };
  
  const handleConfirmSale = () => {
    const saleData = {
      agentId: user.id, // This will be the Supervisor's ID if they are logged in
      packageIds: selectedPackages.map(p => p.id), // <-- Pass array of IDs
      customerName: customerData.name,
      customerPhone: customerData.phone,
      customerAge: parseInt(customerData.age),
      customerGender: customerData.gender,
      smallPhotos: parseInt(paperUsage.small) || 0,
      largePhotos: parseInt(paperUsage.large) || 0,
    };
    
    db.createSale(saleData);
    onSaleComplete();
  };
  
  const FormButton = ({ children, ...props }) => (
    <button
      {...props}
      className="py-2 px-5 rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2"
    >
      {children}
    </button>
  );
  
  const PrimaryButton = ({ children, ...props }) => (
    <FormButton
      {...props}
      className={`${props.className || ''} bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-500`}
    >
      {children}
    </FormButton>
  );
  
  const SecondaryButton = ({ children, ...props }) => (
     <FormButton
      {...props}
      className={`${props.className || ''} bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 focus:ring-indigo-500`}
    >
      {children}
    </FormButton>
  );
  
  const FormInput = (props) => (
    <input 
      {...props} 
      className={`w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all ${props.className || ''}`}
    />
  );
  
  const FormSelect = (props) => (
    <select 
      {...props}
      className={`w-full p-3 border border-gray-300 rounded-lg shadow-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all ${props.className || ''}`}
    />
  );

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div>
            <h2 className="text-xl font-semibold mb-6 text-center">Step 1: Select Package(s)</h2>
            
            {/* --- NEW: Cart Summary --- */}
            {selectedPackages.length > 0 && (
              <div className="mb-6 bg-indigo-50 p-4 rounded-lg space-y-3">
                <h3 className="font-semibold text-gray-700">Selected Packages:</h3>
                <ul className="space-y-2">
                  {selectedPackages.map((pkg, index) => (
                    <li key={index} className="flex justify-between items-center text-sm">
                      <span className="text-gray-800">{pkg.photos} Photos ({pkg.price} EGP)</span>
                      <button onClick={() => handleRemovePackage(index)} className="text-red-500 hover:text-red-700">
                        <XCircle className="w-5 h-5" />
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-indigo-200 pt-3 mt-3 flex justify-between font-bold text-indigo-700">
                  <span>Total:</span>
                  <span>{cartTotal} EGP ({cartPhotos} Photos)</span>
                </div>
              </div>
            )}
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {db.packages.map(pkg => (
                <button
                  key={pkg.id}
                  onClick={() => handleAddPackage(pkg)} // <-- Changed
                  className="p-4 bg-white rounded-lg shadow-md border border-gray-200 hover:shadow-lg hover:border-indigo-500 hover:ring-2 hover:ring-indigo-200 transition-all text-center group"
                >
                  <p className="text-3xl font-bold text-indigo-600 group-hover:text-indigo-700">{pkg.photos}</p>
                  <p className="text-sm text-gray-500">Photos</p>
                  <p className="text-lg font-semibold text-gray-800 mt-2">{pkg.price} EGP</p>
                </button>
              ))}
            </div>
            
            {/* --- NEW: Next Button --- */}
            <div className="flex justify-end mt-8">
              <PrimaryButton 
                onClick={() => setStep(2)} 
                disabled={selectedPackages.length === 0}
                className="disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </PrimaryButton>
            </div>
          </div>
        );
      case 2:
        return (
          <form onSubmit={handleCustomerSubmit}>
            <h2 className="text-xl font-semibold mb-6">Step 2: Enter Customer Data</h2>
            <div className="space-y-4">
              <FormInput type="text" placeholder="Customer Name" value={customerData.name} onChange={e => setCustomerData(c => ({...c, name: e.target.value}))} required />
              <FormInput type="tel" placeholder="Phone Number" value={customerData.phone} onChange={e => setCustomerData(c => ({...c, phone: e.target.value}))} required />
              <FormInput type="number" placeholder="Age" value={customerData.age} onChange={e => setCustomerData(c => ({...c, age: e.target.value}))} required />
              <FormSelect value={customerData.gender} onChange={e => setCustomerData(c => ({...c, gender: e.target.value}))}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </FormSelect>
            </div>
            <div className="flex justify-end space-x-3 mt-8">
              <SecondaryButton type="button" onClick={() => setStep(1)}>Back</SecondaryButton>
              <PrimaryButton type="submit">Next</PrimaryButton>
            </div>
          </form>
        );
      case 3:
        return (
           <form onSubmit={handlePaperSubmit}>
            <h2 className="text-xl font-semibold mb-6">Step 3: Enter Paper Usage</h2>
            <p className="text-sm text-gray-600 mb-4 -mt-2">Enter the total paper used for this entire sale.</p>
            <div className="space-y-4">
              <FormInput type="number" placeholder="Number of Small Pictures" value={paperUsage.small} onChange={e => setPaperUsage(p => ({...p, small: e.target.value}))} />
              <FormInput type="number" placeholder="Number of Large Pictures" value={paperUsage.large} onChange={e => setPaperUsage(p => ({...p, large: e.target.value}))} />
            </div>
            <div className="flex justify-end space-x-3 mt-8">
              <SecondaryButton type="button" onClick={() => setStep(2)}>Back</SecondaryButton>
              <PrimaryButton type="submit">Next</PrimaryButton>
            </div>
          </form>
        );
      case 4:
        return (
          <div>
            <h2 className="text-xl font-semibold mb-6 text-center">Step 4: Generate Receipt</h2>
            <div className="bg-gray-50 p-6 rounded-lg space-y-3 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">Sale Summary</h3>
              
              {/* --- MODIFIED: Show package list --- */}
              <div className="space-y-1">
                <span className="text-gray-600">Packages:</span>
                {selectedPackages.map((pkg, i) => (
                   <div key={i} className="flex justify-between pl-4">
                     <span className="text-sm">{pkg.photos} Photos</span>
                     <span className="text-sm font-medium">{pkg.price} EGP</span>
                   </div>
                ))}
                <div className="flex justify-between font-semibold border-t border-gray-200 pt-1 mt-1">
                  <span>Total:</span>
                  <span>{cartTotal} EGP</span>
                </div>
              </div>
              {/* --- */}
              
              <div className="flex justify-between"><span className="text-gray-600">Customer:</span> <span className="font-semibold">{customerData.name}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Phone:</span> <span className="font-semibold">{customerData.phone}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Small Photos:</span> <span className="font-semibold">{paperUsage.small || 0}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Large Photos:</span> <span className="font-semibold">{paperUsage.large || 0}</span></div>
            </div>
            <div className="flex justify-end space-x-3 mt-8">
              <SecondaryButton type="button" onClick={() => setStep(3)}>Back</SecondaryButton>
              <PrimaryButton 
                onClick={handleConfirmSale}
                className="!bg-green-600 hover:!bg-green-700 focus:!ring-green-500 shadow-lg"
              >
                Confirm & Generate Receipt
              </PrimaryButton>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-100">
      {renderStep()}
    </div>
  );
};

// --- Supervisor Role Components ---

// ***MODIFIED***: Now accepts `onNewSale` and renders `AgentDashboard`
const SupervisorDashboard = ({ user, db, onNewSale, isDrilldown = false, isOwnerView = false }) => {
  // Get all agents in this supervisor's branch
  const agents = useMemo(() => db.allUsers.filter(u => u.role === 'Agent' && u.branch === user.branch), [db.allUsers, user.branch]);
  
  // Get all sales for this branch (made by agents)
  const agentIds = useMemo(() => agents.map(a => a.id), [agents]);
  const branchSalesByAgents = useMemo(() => db.allSales.filter(s => agentIds.includes(s.agentId)), [db.allSales, agentIds]);
  
  // ***MODIFIED***: Calculations are now for *agents only*
  // We don't want to double-count the supervisor's own sales in the branch total
  const branchTotalPhotos = useMemo(() => {
    return branchSalesByAgents.reduce((sum, sale) => sum + (sale.totalPhotos || 0), 0);
  }, [branchSalesByAgents]);
  
  const branchTarget = agents.reduce((sum, a) => sum + (a.target || 800), 0);
  const branchTargetPercent = branchTarget > 0 ? Math.min(100, (branchTotalPhotos / branchTarget) * 100) : 0;
  
  const totalPaperUsed = useMemo(() => calculatePaperUsage(branchSalesByAgents), [branchSalesByAgents]);

  const agentPerformance = useMemo(() => {
    return agents.map(agent => {
      const agentSales = branchSalesByAgents.filter(s => s.agentId === agent.id);
      const totalPhotos = agentSales.reduce((sum, sale) => sum + (sale.totalPhotos || 0), 0);
      const commission = calculateCommission(totalPhotos, agent.target);
      return {
        ...agent,
        totalPhotos,
        commission,
      };
    });
  }, [agents, branchSalesByAgents]);
  
  const totalMoneyMade = useMemo(() => {
     return branchSalesByAgents.reduce((sum, sale) => sum + (sale.totalPrice || 0), 0);
  }, [branchSalesByAgents]);

  return (
    <div className="space-y-6">
      
      {/* --- START: Supervisor's Personal Sales Section --- */}
      {/* We only show this if it's the supervisor's *own* dashboard, not a drilldown */}
      {!isDrilldown && (
        <>
          <h2 className="text-3xl font-bold text-gray-800">My Sales Dashboard</h2>
          {/* This renders the Agent dashboard (stats, target, new sale button) for the supervisor */}
          <AgentDashboard user={user} db={db} onNewSale={onNewSale} />
          <hr className="my-8 border-gray-300" />
          <h2 className="text-3xl font-bold text-gray-800">
            Branch Overview: {db.branches[user.branch]?.name}
          </h2>
          <p className="text-sm text-gray-600 -mt-4">(Performance of agents I manage)</p>
        </>
      )}
      {/* Show title for drilldown, but hide for supervisor's own view (handled above) */}
      {isDrilldown && (
        <h2 className="text-3xl font-bold text-gray-800">Branch: {db.branches[user.branch]?.name}</h2>
      )}
      {/* --- END: Personal Sales Section --- */}
      
      
      {/* Stats Grid (Shows Agent-Only Stats) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Agents' Total Pictures Sold" 
          value={branchTotalPhotos}
          icon={<Users />}
          color="indigo"
        />
        <StatCard 
          title="Agents' Total Target" 
          value={branchTarget}
          icon={<Target />}
          color="blue"
        />
         <StatCard 
          title="Agents' Total Paper Used" 
          value={totalPaperUsed.toLocaleString()}
          icon={<FileText />}
          color="red"
        />
      </div>
      
      {/* Branch Target Progress */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
        <div className="flex justify-between items-center mb-2">
          <span className="font-semibold text-gray-700">Agents' Target Progress</span>
          <span className="font-bold text-indigo-600">{branchTargetPercent.toFixed(0)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-indigo-500 to-purple-500 h-4 rounded-full transition-all duration-500"
            style={{ width: `${branchTargetPercent}%` }}
          ></div>
        </div>
      </div>
      
      {/* Agent Performance Table */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        <h3 className="text-lg font-semibold text-gray-800 p-6 border-b border-gray-200">Agent Performance</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Agent Name</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Photos Sold</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Target</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Commission</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {agentPerformance.map(agent => (
                <tr key={agent.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{agent.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{agent.totalPhotos}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{agent.target || 800}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-medium">{agent.commission.toLocaleString()} EGP</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Owner-Only Features */}
      {isOwnerView && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <StatCard 
             title="Total Money Made by Agents" 
             value={`${totalMoneyMade.toLocaleString()} EGP`}
             icon={<DollarSign />}
             color="green"
           />
           <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 flex flex-col justify-center items-start">
             <h3 className="text-lg font-semibold text-gray-800 mb-2">Customer Data</h3>
             <p className="text-sm text-gray-500 mb-4">Download an Excel file of all customer data for this branch.</p>
             <button className="flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-3 px-5 rounded-lg font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
               <FileDown className="w-5 h-5" />
               <span>Download Customer Data (.xls)</span>
             </button>
           </div>
        </div>
      )}
      
    </div>
  );
};

// --- Manager Role Components ---

const ManagerDashboard = ({ user, db, onBranchClick }) => {
  const myBranches = useMemo(() => {
    return user.managedBranches.map(branchId => db.branches[branchId]);
  }, [user.managedBranches, db.branches]);

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-800">My Branches</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {myBranches.map(branch => (
          <button
            key={branch.id}
            onClick={() => onBranchClick(branch.id)}
            className="p-6 bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-xl hover:border-indigo-300 transition-all duration-300 text-left group"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-gray-800 group-hover:text-indigo-600">{branch.name}</h3>
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-indigo-600 transition-transform group-hover:translate-x-1" />
            </div>
            <p className="text-sm text-gray-500 mt-2">Click to view branch details</p>
          </button>
        ))}
      </div>
    </div>
  );
};

// Re-usable Form Components
const FormInput = (props) => (
  <input 
    {...props} 
    className={`w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all ${props.className || ''}`}
  />
);

const FormSelect = (props) => (
  <select 
    {...props}
    className={`w-full p-3 border border-gray-300 rounded-lg shadow-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all ${props.className || ''}`}
  />
);

const FormButton = ({ children, ...props }) => (
  <button
    {...props}
    className="py-2 px-5 rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2"
  >
    {children}
  </button>
);

const PrimaryButton = ({ children, ...props }) => (
  <FormButton
    {...props}
    className={`${props.className || ''} bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-500`}
  >
    {children}
  </FormButton>
);

const SecondaryButton = ({ children, ...props }) => (
   <FormButton
    {...props}
    className={`${props.className || ''} bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 focus:ring-indigo-500`}
  >
    {children}
  </FormButton>
);
// --- End Re-usable Form Components ---


// ***MODIFIED***: Renamed to ManageStaffPage, layout re-ordered, added Target editing
const ManageStaffPage = ({ user, db, onDone }) => {
  const [name, setName] = useState('');
  const [pin, setPin] = useState('');
  const [role, setRole] = useState('Agent');
  const [branch, setBranch] = useState(user.managedBranches[0] || '');
  const [target, setTarget] = useState(800);
  const [message, setMessage] = useState('');
  
  // ***NEW***: State to hold target inputs
  const [targetUpdates, setTargetUpdates] = useState({});

  const myBranches = useMemo(() => {
    return user.managedBranches.map(branchId => db.branches[branchId]);
  }, [user.managedBranches, db.branches]);

  const staffInMyBranches = useMemo(() => 
    db.allUsers.filter(u => 
      user.managedBranches.includes(u.branch) && (u.role === 'Agent' || u.role === 'Supervisor')
    ), 
    [db.allUsers, user.managedBranches]
  );
  
  // ***NEW***: Sync targetUpdates state when staff list changes
  useEffect(() => {
    const initialTargets = {};
    staffInMyBranches.forEach(staff => {
      if (staff.role === 'Agent') {
        initialTargets[staff.id] = staff.target || 800;
      }
    });
    setTargetUpdates(initialTargets);
  }, [staffInMyBranches]);

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!name || !pin || !branch) {
      setMessage({ type: 'error', text: "Please fill in all required fields."});
      return;
    }
    
    const userData = {
      name,
      pin,
      role,
      branch,
      target: (role === 'Agent' || role === 'Supervisor') ? target : undefined,
    };
    
    db.createUser(userData);
    setMessage({ type: 'success', text: `Successfully created ${role}: ${name}` });
    setName('');
    setPin('');
    setRole('Agent');
  };
  
  const handleRemoveClick = (staffUser) => {
    if (window.confirm(`Are you sure you want to remove ${staffUser.name}? This cannot be undone.`)) {
      db.deleteUser(staffUser.id);
      setMessage({ type: 'success', text: `Successfully removed ${staffUser.name}.` });
    }
  };

  // ***NEW***: Handle target input change
  const handleTargetChange = (userId, value) => {
    setTargetUpdates(prev => ({
      ...prev,
      [userId]: value,
    }));
  };

  // ***NEW***: Handle target update submit
  const handleTargetUpdate = (staffUser) => {
    const newTarget = parseInt(targetUpdates[staffUser.id]);
    if (isNaN(newTarget) || newTarget <= 0) {
      setMessage({ type: 'error', text: "Please enter a valid target." });
      return;
    }
    db.updateUserTarget(staffUser.id, newTarget);
    setMessage({ type: 'success', text: `Updated ${staffUser.name}'s target to ${newTarget}.` });
  };


  return (
    <div className="max-w-lg mx-auto space-y-8">
      {/* --- Add Staff Form --- */}
      <form onSubmit={handleAddSubmit} className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-100 space-y-4">
        <h2 className="text-xl font-bold text-gray-800">Add New Staff</h2>
        
        {message && (
          <div className={`p-3 rounded-lg text-sm ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {message.text}
          </div>
        )}
        
        <FormInput type="text" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} required />
        <FormInput type="password" placeholder="4-Digit PIN" value={pin} onChange={e => setPin(e.target.value.replace(/[^0-9]/g, '').slice(0, 4))} maxLength="4" required />
        
        <FormSelect value={role} onChange={e => setRole(e.target.value)}>
          <option value="Agent">Agent</option>
          <option value="Supervisor">Supervisor</option>
        </FormSelect>
        
        <FormSelect value={branch} onChange={e => setBranch(e.target.value)} required>
          <option value="" disabled>Select a branch</option>
          {myBranches.map(b => (
            <option key={b.id} value={b.id}>{b.name}</option>
          ))}
        </FormSelect>
        
        {(role === 'Agent' || role === 'Supervisor') && (
          <FormInput type="number" placeholder="Staff Target (default 800)" value={target} onChange={e => setTarget(parseInt(e.target.value))} />
        )}
        
        <div className="flex justify-end space-x-3 pt-4">
           <SecondaryButton type="button" onClick={onDone}>Done</SecondaryButton>
           <PrimaryButton type="submit">Create User</PrimaryButton>
        </div>
      </form>

      {/* --- Manage Staff Section (Remove & Edit Target) --- */}
      <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-100 space-y-4">
        <h2 className="text-xl font-bold text-gray-800">Manage Staff</h2>
        {staffInMyBranches.length === 0 ? (
          <p className="text-sm text-gray-500">You have no staff to manage.</p>
        ) : (
          <div className="max-h-96 overflow-y-auto space-y-3 pr-2">
            {staffInMyBranches.map(staffUser => (
              <div key={staffUser.id} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-gray-800">{staffUser.name}</p>
                    <p className="text-sm text-gray-500">{staffUser.role} at {db.branches[staffUser.branch]?.name}</p>
                  </div>
                  <button 
                    onClick={() => handleRemoveClick(staffUser)}
                    className="p-2 text-red-600 hover:bg-red-100 rounded-full transition-colors"
                    title={`Remove ${staffUser.name}`}
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                {/* --- NEW: Target Editor --- */}
                {(staffUser.role === 'Agent' || staffUser.role === 'Supervisor') && (
                  <div className="mt-3 pt-3 border-t border-gray-200 flex items-center space-x-2">
                    <label htmlFor={`target-${staffUser.id}`} className="text-sm font-medium text-gray-600">Target:</label>
                    <FormInput 
                      type="number" 
                      id={`target-${staffUser.id}`}
                      value={targetUpdates[staffUser.id] || ''}
                      onChange={(e) => handleTargetChange(staffUser.id, e.target.value)}
                      className="w-24 p-2 text-sm"
                      placeholder="800"
                    />
                    <PrimaryButton onClick={() => handleTargetUpdate(staffUser)} className="py-2 px-3 text-sm">
                      Update
                    </PrimaryButton>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};


// --- Owner Role Components ---

const OwnerDashboard = ({ user, db, onManagerClick }) => {
  const managers = useMemo(() => {
    return db.allUsers.filter(u => u.role === 'Manager').map(manager => ({
      ...manager,
      branches: manager.managedBranches.map(id => db.branches[id])
    }));
  }, [db.allUsers, db.branches]);

  // ***NEW*** Company-wide stats
  const totalPaper = useMemo(() => calculatePaperUsage(db.allSales), [db.allSales]);
  const totalRevenue = useMemo(() => db.allSales.reduce((sum, sale) => sum + (sale.totalPrice || 0), 0), [db.allSales]);

  // ***NEW*** Handle Start New Month
  const handleNewMonth = () => {
    if (window.confirm("ARE YOU SURE?\n\nThis will delete ALL sales and reset ALL commissions for the entire company.\n\nCustomer data will NOT be affected.\n\nThis action cannot be undone.")) {
      db.startNewMonth();
    }
  };

  return (
    <div className="space-y-6">
      
      {/* --- NEW: Company Stats --- */}
      <h2 className="text-3xl font-bold text-gray-800">Company Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <StatCard 
          title="Company-Wide Revenue" 
          value={`${totalRevenue.toLocaleString()} EGP`}
          icon={<DollarSign />}
          color="green"
        />
        <StatCard 
          title="Company-Wide Paper Used" 
          value={totalPaper.toLocaleString()}
          icon={<FileText />}
          color="red"
        />
      </div>

      {/* --- NEW: Start New Month Button --- */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-red-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-xl font-semibold text-red-700">Administrative Actions</h3>
            <p className="text-gray-600 mt-1">Clear all sales and commissions to start a new month.</p>
          </div>
          <button
            onClick={handleNewMonth}
            className="flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white py-3 px-5 rounded-lg font-semibold shadow-lg hover:shadow-xl transform transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 mt-4 sm:mt-0"
          >
            <Trash2 className="w-5 h-5" />
            <span>Start New Month</span>
          </button>
        </div>
      </div>
      
      <h2 className="text-3xl font-bold text-gray-800">Manager Overview</h2>
      <div className="space-y-8">
        {managers.map(manager => (
          <div key={manager.id} className="bg-white rounded-xl shadow-lg border border-gray-100 transition-shadow duration-300 hover:shadow-xl">
            <button
              onClick={() => onManagerClick(manager.id)}
              className="w-full p-6 text-left flex justify-between items-center group"
            >
              <h3 className="text-2xl font-semibold text-gray-800 group-hover:text-indigo-600">{manager.name}</h3>
              <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-indigo-600 transition-transform group-hover:translate-x-1" />
            </button>
            <div className="p-6 border-t border-gray-200">
              <h4 className="text-sm font-semibold text-gray-500 uppercase mb-3">Assigned Branches:</h4>
              <div className="flex flex-wrap gap-3">
                {manager.branches.map(branch => (
                  <span key={branch.id} className="py-2 px-4 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                    {branch.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ***MODIFIED***: Calculations now for Agents ONLY
const OwnerManagerSummary = ({ manager, db, onBranchClick }) => {
  const summary = useMemo(() => {
    let totalPhotos = 0;
    let totalTarget = 0;
    let totalPaper = 0;
    
    const branchSummaries = manager.managedBranches.map(branchId => {
      const branch = db.branches[branchId];
      // ***MODIFIED***: Staff is now ONLY agents
      const staff = db.allUsers.filter(u => u.branch === branchId && (u.role === 'Agent'));
      const staffIds = staff.map(a => a.id);
      const branchSales = db.allSales.filter(s => staffIds.includes(s.agentId));
      
      const branchTotalPhotos = branchSales.reduce((sum, sale) => sum + (sale.totalPhotos || 0), 0);
      
      // ***MODIFIED***: Target is now ONLY agents
      const branchTarget = staff.reduce((sum, a) => sum + (a.target || 800), 0);
      const branchTargetPercent = branchTarget > 0 ? Math.min(100, (branchTotalPhotos / branchTarget) * 100) : 0;
      
      totalPhotos += branchTotalPhotos;
      totalTarget += branchTarget;
      totalPaper += calculatePaperUsage(branchSales);
      
      return {
        id: branchId,
        name: branch.name,
        target: branchTarget,
        photosSold: branchTotalPhotos,
        percent: branchTargetPercent,
      };
    });
    
    const totalTargetPercent = totalTarget > 0 ? Math.min(100, (totalPhotos / totalTarget) * 100) : 0;
    
    return {
      branches: branchSummaries,
      totalPhotos,
      totalTarget,
      totalPaper,
      targetPercent: totalTargetPercent,
    };
  }, [manager.managedBranches, db]);

  const { branches, totalPhotos, totalTarget, totalPaper, targetPercent } = summary;

  return (
    <div className="space-y-6">
      {/* Manager Total Stats - Now shows totals for AGENTS ONLY */}
      <h3 className="text-xl font-semibold text-gray-800">Manager's Agent Performance</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         <StatCard 
           title="Agents' Total Photos" 
           value={totalPhotos.toLocaleString()}
           icon={<Users />}
           color="indigo"
         />
         <StatCard 
           title="Agents' Total Target" 
           value={totalTarget.toLocaleString()}
           icon={<Target />}
           color="blue"
         />
         <StatCard 
           title="Agents' Total Paper" 
           value={totalPaper.toLocaleString()}
           icon={<FileText />}
           color="red"
         />
         <StatCard 
           title="Agent Target Achieved" 
           value={`${targetPercent.toFixed(0)}%`}
           icon={<PieChart />}
           color={targetPercent >= 100 ? "green" : "yellow"}
         />
      </div>
      
      {/* Branch Breakdown */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-gray-800">Branch Breakdown (Agents Only)</h3>
        {branches.map(branch => (
          <div key={branch.id} className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <h4 className="text-lg font-semibold text-gray-800">{branch.name}</h4>
              <button
                onClick={() => onBranchClick(branch.id)}
                className="flex items-center space-x-2 text-indigo-600 hover:text-indigo-800 font-semibold mt-2 sm:mt-0 group"
              >
                <span>View Full Branch Details</span>
                <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
            <div className="mt-4 space-y-2">
              <p className="text-sm text-gray-600">
                <span className="font-medium text-gray-800">Photos Sold:</span> {branch.photosSold.toLocaleString()} / {branch.target.toLocaleString()}
              </p>
               <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  className="bg-indigo-600 h-2.5 rounded-full" 
                  style={{ width: `${branch.percent}%` }}
                ></div>
              </div>
              <p className="text-right text-sm font-semibold text-indigo-600">{branch.percent.toFixed(0)}% Achieved</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ***MODIFIED***: Layout re-ordered
const AddManagerPage = ({ db, onDone }) => {
  const [name, setName] = useState('');
  const [pin, setPin] = useState('');
  const [assignedBranches, setAssignedBranches] = useState([]);
  const [message, setMessage] = useState('');

  const unassignedBranches = useMemo(() => {
    const allManagedBranches = new Set(
      db.allUsers
        .filter(u => u.role === 'Manager')
        .flatMap(m => m.managedBranches)
    );
    return db.allBranches.filter(b => !allManagedBranches.has(b.id));
  }, [db.allUsers, db.allBranches]);
  
  const allManagers = useMemo(() => db.allUsers.filter(u => u.role === 'Manager'), [db.allUsers]);

  const handleToggleBranch = (branchId) => {
    setAssignedBranches(prev => 
      prev.includes(branchId) 
        ? prev.filter(id => id !== branchId)
        : [...prev, branchId]
    );
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!name || !pin) {
      setMessage({ type: 'error', text: "Please fill in name and PIN." });
      return;
    }
    
    db.createManager({ name, pin, managedBranches: assignedBranches });
    setMessage({ type: 'success', text: `Successfully created manager: ${name}` });
    setName('');
    setPin('');
    setAssignedBranches([]);
  };

  const handleRemoveClick = (managerUser) => {
    if (window.confirm(`Are you sure you want to remove ${managerUser.name}? This cannot be undone.`)) {
      db.deleteUser(managerUser.id);
      setMessage({ type: 'success', text: `Successfully removed ${managerUser.name}.` });
    }
  };

  return (
    <div className="max-w-lg mx-auto space-y-8">
      {/* --- Add Manager Form --- */}
      <form onSubmit={handleAddSubmit} className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-100 space-y-4">
        <h2 className="text-xl font-bold text-gray-800">Add New Manager</h2>
        
        {message && (
          <div className={`p-3 rounded-lg text-sm ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {message.text}
          </div>
        )}
        
        <FormInput type="text" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} required />
        <FormInput type="password" placeholder="4-Digit PIN" value={pin} onChange={e => setPin(e.target.value.replace(/[^0-9]/g, '').slice(0, 4))} maxLength="4" required />
        
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-2">Assign Branches:</h3>
          <div className="max-h-48 overflow-y-auto border border-gray-200 rounded-lg p-3 space-y-2">
            {unassignedBranches.length === 0 && <p className="text-sm text-gray-500">No unassigned branches available.</p>}
            {unassignedBranches.map(branch => (
              <label key={branch.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer">
                <input 
                  type="checkbox"
                  checked={assignedBranches.includes(branch.id)}
                  onChange={() => handleToggleBranch(branch.id)}
                  className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                />
                <span className="text-gray-700">{branch.name}</span>
              </label>
            ))}
          </div>
        </div>
        
        <div className="flex justify-end space-x-3 pt-4">
           <SecondaryButton type="button" onClick={onDone}>Done</SecondaryButton>
           <PrimaryButton type="submit">Create Manager</PrimaryButton>
        </div>
      </form>

      {/* --- Remove Manager Section --- */}
      <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-100 space-y-4">
        <h2 className="text-xl font-bold text-gray-800">Remove Manager</h2>
        {allManagers.length === 0 ? (
          <p className="text-sm text-gray-500">There are no managers to remove.</p>
        ) : (
          <div className="max-h-64 overflow-y-auto space-y-3 pr-2">
            {allManagers.map(managerUser => (
              <div key={managerUser.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                <div>
                  <p className="font-semibold text-gray-800">{managerUser.name}</p>
                  <p className="text-sm text-gray-500">Manages {managerUser.managedBranches.length} branch(es)</p>
                </div>
                <button 
                  onClick={() => handleRemoveClick(managerUser)}
                  className="p-2 text-red-600 hover:bg-red-100 rounded-full transition-colors"
                  title={`Remove ${managerUser.name}`}
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ***NEW***: Component for adding/removing branches
const AddBranchPage = ({ db, onDone }) => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  // Find all branches that are assigned to a manager or staff
  const assignedBranchIds = useMemo(() => {
    const managed = new Set(db.allUsers.filter(u => u.role === 'Manager').flatMap(m => m.managedBranches));
    const staffed = new Set(db.allUsers.filter(u => u.branch).map(u => u.branch));
    return new Set([...managed, ...staffed]);
  }, [db.allUsers]);

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!name) {
      setMessage({ type: 'error', text: "Please enter a branch name." });
      return;
    }
    db.createBranch(name);
    setMessage({ type: 'success', text: `Successfully created branch: ${name}` });
    setName('');
  };

  const handleRemoveClick = (branch) => {
    if (window.confirm(`Are you sure you want to remove ${branch.name}? This cannot be undone.`)) {
      const success = db.deleteBranch(branch.id);
      if (success) {
        setMessage({ type: 'success', text: `Successfully removed ${branch.name}.` });
      } else {
        setMessage({ type: 'error', text: `Cannot remove ${branch.name}, it is still in use.` });
      }
    }
  };

  return (
    <div className="max-w-lg mx-auto space-y-8">
      {/* --- Add Branch Form --- */}
      <form onSubmit={handleAddSubmit} className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-100 space-y-4">
        <h2 className="text-xl font-bold text-gray-800">Add New Branch</h2>
        
        {message && (
          <div className={`p-3 rounded-lg text-sm ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {message.text}
          </div>
        )}
        
        <FormInput type="text" placeholder="New Branch Name" value={name} onChange={e => setName(e.target.value)} required />
        
        <div className="flex justify-end space-x-3 pt-4">
           <SecondaryButton type="button" onClick={onDone}>Done</SecondaryButton>
           <PrimaryButton type="submit">Create Branch</PrimaryButton>
        </div>
      </form>

      {/* --- Remove Branch Section --- */}
      <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-100 space-y-4">
        <h2 className="text-xl font-bold text-gray-800">Remove Branch</h2>
        {db.allBranches.length === 0 ? (
          <p className="text-sm text-gray-500">There are no branches to remove.</p>
        ) : (
          <div className="max-h-64 overflow-y-auto space-y-3 pr-2">
            {db.allBranches.map(branch => {
              const isAssigned = assignedBranchIds.has(branch.id);
              return (
                <div key={branch.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div>
                    <p className={`font-semibold ${isAssigned ? 'text-gray-400' : 'text-gray-800'}`}>{branch.name}</p>
                    {isAssigned && (
                      <p className="text-xs text-yellow-600 flex items-center space-x-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>Cannot delete: Branch is in use.</span>
                      </p>
                    )}
                  </div>
                  <button 
                    onClick={() => handleRemoveClick(branch)}
                    className={`p-2 rounded-full transition-colors ${
                      isAssigned 
                        ? 'text-gray-400 cursor-not-allowed' 
                        : 'text-red-600 hover:bg-red-100'
                    }`}
                    title={isAssigned ? "Cannot remove an assigned branch" : `Remove ${branch.name}`}
                    disabled={isAssigned}
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};


// --- Common Components (Visible to multiple roles) ---

const CustomerListPage = ({ user, db }) => {
  const customers = useMemo(() => {
    if (user.role === 'Agent') {
      return db.allCustomers.filter(c => c.agentId === user.id);
    }
    if (user.role === 'Supervisor') {
      // Show customers from supervisor's *own* sales + their agents' sales
      const agentIds = db.allUsers
        .filter(u => u.branch === user.branch && u.role === 'Agent')
        .map(u => u.id);
      const allBranchIds = [...agentIds, user.id];
      return db.allCustomers.filter(c => allBranchIds.includes(c.agentId));
    }
    // Managers and Owners see all customers
    return db.allCustomers;
  }, [user, db.allCustomers, db.allUsers]);

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
      <h2 className="text-xl font-bold text-gray-800 p-6 border-b border-gray-200">Customer List</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Phone</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Age</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Gender</th>
              {(user.role !== 'Agent') && (
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Agent</th>
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {customers.map(customer => (
              <tr key={customer.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{customer.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{customer.phone}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{customer.age}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{customer.gender}</td>
                {(user.role !== 'Agent') && (
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{db.users[customer.agentId]?.name || 'N/A'}</td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const AgentListPage = ({ db }) => {
  // Show all agents, supervisors, and managers
  const staff = useMemo(() => {
    return db.allUsers.filter(u => u.role !== 'Owner');
  }, [db.allUsers]);

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
      <h2 className="text-xl font-bold text-gray-800 p-6 border-b border-gray-200">All Staff</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Role</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Branch</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {staff.map(agent => (
              <tr key={agent.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{agent.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  <span className={`px-2 py-0.5 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    agent.role === 'Agent' ? 'bg-blue-100 text-blue-800' :
                    agent.role === 'Supervisor' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-purple-100 text-purple-800'
                  }`}>
                    {agent.role}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{agent.branch ? db.branches[agent.branch]?.name : 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const ChangePinPage = ({ user, onPinUpdate, onDone }) => {
  const [oldPin, setOldPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (oldPin !== user.pin) {
      setError("Incorrect old PIN.");
      return;
    }
    if (newPin.length !== 4) {
      setError("New PIN must be 4 digits.");
      return;
    }
    if (newPin !== confirmPin) {
      setError("New PINs do not match.");
      return;
    }

    onPinUpdate(user.id, newPin);
    setSuccess("PIN updated successfully!");
    setOldPin('');
    setNewPin('');
    setConfirmPin('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-xl shadow-lg border border-gray-100 max-w-sm mx-auto space-y-4">
      <h2 className="text-xl font-bold text-gray-800">Change Your PIN</h2>
      
      {error && <div className="p-3 bg-red-100 text-red-700 rounded-lg text-sm">{error}</div>}
      {success && <div className="p-3 bg-green-100 text-green-700 rounded-lg text-sm">{success}</div>}
      
      <FormInput type="password" placeholder="Old 4-Digit PIN" value={oldPin} onChange={e => setOldPin(e.target.value.replace(/[^0-9]/g, '').slice(0, 4))} maxLength="4" required />
      <FormInput type="password" placeholder="New 4-Digit PIN" value={newPin} onChange={e => setNewPin(e.target.value.replace(/[^0-9]/g, '').slice(0, 4))} maxLength="4" required />
      <FormInput type="password" placeholder="Confirm New PIN" value={confirmPin} onChange={e => setConfirmPin(e.target.value.replace(/[^0-9]/g, '').slice(0, 4))} maxLength="4" required />
      
      <div className="flex justify-end space-x-3 pt-4">
         <SecondaryButton type="button" onClick={onDone}>Done</SecondaryButton>
         <PrimaryButton type="submit">Update PIN</PrimaryButton>
      </div>
    </form>
  );
};


/* --- Main App Component --- */

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [loginError, setLoginError] = useState('');
  
  // This is our mock database. In a real app, this hook would manage
  // connection to Firestore and hold our state.
  const db = useMockDatabase();

  // Handle Login
  const handleLogin = (pin) => {
    setLoginError('');
    const user = db.allUsers.find(u => u.pin === pin);
    if (user) {
      setCurrentUser(user);
    } else {
      setLoginError('Invalid PIN code. Please try again.');
    }
  };

  // Handle Logout
  const handleLogout = () => {
    setCurrentUser(null);
    setLoginError('');
  };
  
  // Persist user/sales data to localStorage to simulate a database
  // This part is not in the SRS but makes the app stateful across reloads
  
  // NOTE: This feature is disabled for now to ensure a clean state on each
  // reload as per the INITIAL_USERS and MOCK_SALES.
  // To enable, uncomment the useEffect blocks.

  /*
  const [isDbLoaded, setIsDbLoaded] = useState(false);
  
  // Load state from localStorage on mount
  useEffect(() => {
    try {
      const storedUsers = localStorage.getItem('tasweera_users');
      const storedSales = localStorage.getItem('tasweera_sales');
      const storedCustomers = localStorage.getItem('tasweera_customers');
      
      if (storedUsers) db.setUsers(JSON.parse(storedUsers));
      if (storedSales) db.setSales(JSON.parse(storedSales));
      if (storedCustomers) db.setCustomers(JSON.parse(storedCustomers));

    } catch (e) {
      console.error("Failed to load from localStorage", e);
      // If load fails, we'll just use the initial mock data
    }
    setIsDbLoaded(true);
  }, []); // Empty array ensures this runs only once on mount

  // Save state to localStorage on change
  useEffect(() => {
    if (isDbLoaded) {
      try {
        localStorage.setItem('tasweera_users', JSON.stringify(db.users));
        localStorage.setItem('tasweera_sales', JSON.stringify(db.sales));
        localStorage.setItem('tasweera_customers', JSON.stringify(db.customers));
      } catch (e) {
        console.error("Failed to save to localStorage", e);
      }
    }
  }, [db.users, db.sales, db.customers, isDbLoaded]);
  */


  // Render the correct page
  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} error={loginError} />;
  }

  return (
    <ErrorBoundary>
      <DashboardPage 
        user={currentUser} 
        db={db}
        onLogout={handleLogout} 
      />
    </ErrorBoundary>
  );
}