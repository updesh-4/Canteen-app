# Canteen Ordering System

### ✅ Core Requirements
- **TypeScript**: 100% TypeScript implementation with strict mode
- **React Query**: All data fetching uses @tanstack/react-query
- **TailwindCSS**: Complete responsive design with Tailwind utility classes
- **Loading States**: Comprehensive loading indicators on all async operations
- **Error States**: User-friendly error messages with retry options
- **LocalStorage**: Recent orders (last 10) persisted in localStorage

### ✅ Additional Features
- **State Management**: Zustand for global state
- **Form Validation**: React Hook Form with comprehensive validation
- **Component Reusability**: Modular, reusable components
- **Responsive Design**: Mobile-first, works on all screen sizes
- **Mock API**: JSON Server for realistic API simulation

## 🎯 Features

#Snacks Management
- View all available snacks in a responsive grid
- Add new snacks with name and price
- Display snack prices and order counts
- Place orders from snack cards

# Student Management
-  View all students with spending details
-  Create students with auto-generated referral codes
-  View individual student details
-  Track total spending per student

# Order Management
-  Place orders with snack, student, and quantity selection
-  Quantity validation (1-5 items max)
-  Real-time total calculation
-  Order history for each student
-  Recent orders stored in localStorage

# UX Features
- Clickable logo returns to home
-  Smart form pre-selection (student auto-selected on detail page)
-  Snack dropdown for flexible ordering
-  Loading spinners on all async operations
-  Error messages with retry functionality
-  Empty states with helpful CTAs
-  Form validation with inline error messages

##  Quick Start

# Prerequisites
- Node.js (v18 or higher)
- npm or yarn

# Installation

1. **Navigate to project directory**
   ```bash
   cd canteen-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the mock API server**
   ```bash
   npm run server
   ```
   Server runs on `http://localhost:3001`

4. **Start the development server** (in a new terminal)
   ```bash
   npm run dev
   ```
   App runs on `http://localhost:3000`

5. **Build for production** (optional)
   ```bash
   npm run build
   npm run preview
   ```

## 📁 Project Structure

```
canteen-app/
├── src/
│   ├── api/
│   │   └── index.ts              # API service layer + localStorage
│   ├── components/
│   │   ├── CreateSnackForm.tsx   # Add new snacks
│   │   ├── CreateStudentForm.tsx # Add new students
│   │   ├── ErrorMessage.tsx      # Error display
│   │   ├── Loading.tsx           # Loading spinner
│   │   ├── Navigation.tsx        # Top navigation
│   │   ├── OrderForm.tsx         # Order placement modal
│   │   ├── SnackCard.tsx         # Snack display card
│   │   └── StudentListItem.tsx   # Student list item
│   ├── pages/
│   │   ├── SnacksPage.tsx        # Home page - snacks grid
│   │   ├── StudentsPage.tsx      # Students list
│   │   └── StudentDetailPage.tsx # Student detail + orders
│   ├── store/
│   │   └── index.ts              # Zustand store
│   ├── types/
│   │   └── index.ts              # TypeScript interfaces
│   ├── App.tsx                   # Main app component
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Tailwind directives
├── db.json                       # Mock database
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
└── README.md
```

## 🛠️ Tech Stack

### Core Technologies
- **React 18.2** - UI library
- **TypeScript 5.3** - Type safety
- **TailwindCSS 3.4** - Utility-first styling
- **Vite** - Build tool and dev server

### State Management
- **Zustand** - Lightweight global state
- **React Query (@tanstack/react-query)** - Server state, caching, data fetching

### Form Handling
- **React Hook Form** - Performant form validation

### Routing
- **React Router v6** - Client-side routing

### API
- **Axios** - HTTP client
- **JSON Server** - Mock REST API

## 🎨 TailwindCSS Implementation

### Responsive Design
```javascript
// Mobile-first approach
grid-cols-1              // Mobile
sm:grid-cols-2          // Small tablets (640px+)
lg:grid-cols-3          // Laptops (1024px+)
xl:grid-cols-4          // Desktops (1280px+)
```

### Custom Theme
```javascript
// tailwind.config.js
colors: {
  primary: { 50-700 },    // Red accent
  secondary: { 50-700 },  // Green accent
}
fontFamily: {
  sans: ['Inter'],        // Body text
  display: ['Lexend'],    // Headings
}
```

### Utility Classes
- **Components**: Reusable `.btn`, `.input`, `.card` classes
- **Responsive**: All components adapt to screen size
- **States**: Hover, focus, disabled states
- **Transitions**: Smooth animations

## 📊 TypeScript Implementation

### Strict Type Safety
```typescript
// tsconfig.json
"strict": true
"noUnusedLocals": true
"noUnusedParameters": true
```

### Type Definitions
```typescript
interface Snack {
  id: string;
  name: string;
  price: number;
  ordersCount: number;
}

interface Student {
  id: string;
  name: string;
  referralCode: string;
  totalSpent: number;
}

interface Order {
  id: string;
  studentId: string;
  snackId: string;
  snackName: string;
  quantity: number;
  payableAmount: number;
  timestamp: string;
}
```

## 🔄 React Query Usage

### Queries (Data Fetching)
```typescript
const { data, isLoading, isError, refetch } = useQuery({
  queryKey: ['snacks'],
  queryFn: snacksApi.getAll,
});
```

### Mutations (Data Updates)
```typescript
const mutation = useMutation({
  mutationFn: ordersApi.create,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['orders'] });
  },
});
```

### Benefits
- Automatic caching
- Background refetching
- Loading & error states
- Optimistic updates
- Request deduplication

## 💾 LocalStorage Integration

### Recent Orders Persistence
```typescript
// Automatically saves last 10 orders
export const localStorageApi = {
  getRecentOrders: (): Order[] => {...},
  clearRecentOrders: (): void => {...}
};
```

### Usage
- Orders saved on creation
- Persists across sessions
- Accessible via API
- Error handling included

## 🎯 API Endpoints

### Snacks
```
GET    /snacks         - Get all snacks
POST   /snacks         - Create snack
PATCH  /snacks/:id     - Update snack
```

### Students
```
GET    /students       - Get all students
GET    /students/:id   - Get student by ID
POST   /students       - Create student
PATCH  /students/:id   - Update student
```

### Orders
```
GET    /orders                    - Get all orders
GET    /orders?studentId=:id      - Get orders by student
POST   /orders                    - Create order
```

## 🧪 Form Validation

### React Hook Form Rules
```typescript
{
  required: 'Field is required',
  minLength: { value: 2, message: 'Too short' },
  maxLength: { value: 50, message: 'Too long' },
  min: { value: 1, message: 'Min is 1' },
  max: { value: 5, message: 'Max is 5' },
  pattern: { value: /regex/, message: 'Invalid format' }
}
```

### Validation Features
- Real-time validation
- Inline error messages
- TypeScript integration
- Custom validation rules

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (1 column)
- **Tablet**: 640px - 1024px (2 columns)
- **Laptop**: 1024px - 1280px (3 columns)
- **Desktop**: > 1280px (4 columns)

## ⚡ Performance Optimizations

- React Query caching (30s stale time)
- Minimal re-renders (React Hook Form)
- Vite hot module replacement
- TailwindCSS purging (production)
- Code splitting potential

## 🔒 Type Safety Features

- 100% TypeScript coverage
- No `any` types
- Strict mode enabled
- Comprehensive interfaces
- Type inference

## 📚 Key Learning Points

### React Query Benefits
- Eliminates boilerplate
- Built-in caching layer
- Automatic retry logic
- Loading & error states
- Background updates

### TailwindCSS Advantages
- Rapid development
- Consistent design system
- Small bundle size
- Responsive utilities
- No CSS conflicts

### TypeScript Value
- Catch errors at compile time
- Better IDE support
- Self-documenting code
- Refactoring confidence

## 🚧 Future Enhancements

- [ ] Payment integration
- [ ] Order cancellation
- [ ] Receipt generation
- [ ] Analytics dashboard
- [ ] Real-time notifications
- [ ] Dark mode
- [ ] Multi-language support
- [ ] Print orders

## 📄 License

MIT License - Free to use for learning and commercial projects.

## 🙏 Acknowledgments

Built following industry best practices for:
- Component architecture
- State management
- Form handling
- API integration
- Responsive design
- Type safety

---


