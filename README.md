# User Management Dashboard

A modern, responsive web application for managing user data built with React.js. This project demonstrates component-based architecture, state management, API integration, and routing.

## 🚀 Live Demo

[Add your deployed link here]

## 📸 Screenshots

[Add screenshots here]

## ✨ Features

### Core Features
- **User Directory**: Browse all users in an elegant card layout
- **Search Functionality**: Filter users by name or email in real-time
- **User Details**: View comprehensive information about any user
- **Add New Users**: Form with validation to add users to the directory
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

### Bonus Features
- **LocalStorage Persistence**: Added users are saved locally and persist across sessions
- **Toast Notifications**: User-friendly feedback for actions
- **Loading States**: Smooth loading indicators while fetching data
- **Empty States**: Helpful messages when no data is available

## 🛠️ Tech Stack

- **React 18.3** - UI library with functional components and hooks
- **React Router v6** - Client-side routing
- **TypeScript** - Type safety and better developer experience
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautifully designed components
- **TanStack Query** - Powerful data fetching and caching
- **React Hook Form + Zod** - Form handling with validation
- **Vite** - Fast build tool and dev server

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd user-management-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:8080`

### Build for Production
```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.tsx      # Main layout with navigation
│   ├── UserCard.tsx    # User card component
│   ├── SearchBar.tsx   # Search input component
│   └── ui/             # shadcn/ui components
├── pages/              # Page components
│   ├── Index.tsx       # Home page (user list)
│   ├── UserDetails.tsx # Individual user details
│   └── AddUser.tsx     # Add new user form
├── lib/                # Utility functions
│   ├── api.ts          # API calls
│   └── storage.ts      # LocalStorage operations
├── types/              # TypeScript type definitions
│   └── user.ts         # User type interfaces
└── App.tsx             # Root component with routing
```

## 🔌 API Integration

The app uses the [JSONPlaceholder API](https://jsonplaceholder.typicode.com/) for demo data:

- `GET /users` - Fetch all users
- `GET /users/:id` - Fetch single user by ID

New users added through the form are stored in localStorage and merged with API data.

## 💡 My Approach

### Architecture Decisions

1. **Component-Based Design**: Broke down the UI into small, reusable components for better maintainability

2. **State Management**: Used React Query for server state and React hooks for local state - keeps data fresh and cached efficiently

3. **Form Validation**: Implemented Zod schema validation to ensure data quality before submission

4. **Routing Strategy**: Set up protected routes and dynamic routing for user details using React Router

5. **Data Persistence**: Combined API data with localStorage to provide a seamless experience for added users

### Design Approach

- Clean, modern UI with professional color scheme
- Card-based layout for better visual hierarchy
- Smooth transitions and hover effects for better UX
- Mobile-first responsive design
- Consistent spacing and typography

## 🎯 Features Breakdown

### Search Implementation
- Real-time filtering using React state
- Searches across name and email fields
- Case-insensitive matching
- Shows user count dynamically

### Form Validation
- Client-side validation with Zod
- Input length restrictions
- Email format validation
- Phone number validation
- Clear error messages

### LocalStorage Integration
- Saves new users to browser storage
- Merges local users with API data
- Persists across page reloads
- Unique ID generation using timestamps

## 🧪 Testing

You can test the application by:
1. Viewing the list of users fetched from the API
2. Searching for users by name or email
3. Clicking on a user to view details
4. Adding a new user through the form
5. Verifying the new user appears in the list

## 📝 Notes

- This is a frontend-only application - no backend required
- New users are stored locally and won't persist across different browsers/devices
- The API data is read-only from JSONPlaceholder

## 🤝 Contributing

Feel free to fork this project and submit pull requests!

## 📄 License

This project is open source and available under the MIT License.

---

Built with ❤️ using React and TypeScript
