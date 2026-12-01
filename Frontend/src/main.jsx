import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import Register from './components/Register.jsx'
import Logins from './components/Logins.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import AdminDashboard from './components/dashboards/Admin/AdminDashboard.jsx'
import RoleRoutes from './components/RoleRoutes.jsx'
import Landings from './components/Landings.jsx'
import Unauthrized from './components/Unauthrized.jsx'
import ErrorPage from './components/ErrorPage.jsx'
import EmployeeDashboard from './components/dashboards/Employee/EmployeeDashboard.jsx'
import ManagerDashboard from './components/dashboards/Manager/ManagerDashboard.jsx'
import GuestRoute from './components/GuestRoute.jsx'
import AdminCheck from './components/dashboards/Admin/AdminCheck.jsx'
import AdminRegis from './components/dashboards/Admin/AdminRegis.jsx'
import ManagerRequest from './components/dashboards/Manager/ManagerRequests.jsx'
import ManagerTaks from './components/dashboards/Manager/ManagerTaks.jsx'
import EmployeeRequests from './components/dashboards/Employee/EmployeeRequests.jsx'
import EmployeeTasks from './components/dashboards/Employee/EmployeeTasks.jsx'
import CommentSection from './components/CommentSection.jsx'
import Dashboard from './components/dashboards/Admin/Dashboard.jsx'
import AdminTasks from './components/dashboards/Admin/AdminTasks.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '',
        element: <Landings />
      },
      {
        element: <GuestRoute />,
        children: [
          {
            path: 'login',
            element: <Logins />
          },
          {
            path: 'register',
            element: <Register />
          }
        ]
      },
      {
        element: <AdminCheck />,
        children: [
          {
            path: 'addAdmin',
            element: <AdminRegis />
          }
        ]
      },
      {
        path: 'unauth',
        element: <Unauthrized />
      },
      {
        path: '*',
        element: <ErrorPage />
      },
      {
        element: <ProtectedRoute />,
        children:
          [
            {
              element: <RoleRoutes role="employee" />,
              children: [
                {
                  path: 'employee',
                  element: <EmployeeDashboard />,
                  children: [
                    {
                      path: '',
                      element: <EmployeeRequests />
                    },
                    {
                      path: 'tasks',
                      element: <EmployeeTasks />
                    }
                  ]
                }
              ]
            },
            {
              element: <RoleRoutes role="manager" />,
              children: [
                {
                  path: 'manager',
                  element: <ManagerDashboard />,
                  children: [
                    {
                      path: '',
                      element: <ManagerRequest />
                    },
                    {
                      path: 'tasks',
                      element: <ManagerTaks />
                    }
                  ]
                }
              ]
            },
            {
              element: <RoleRoutes role="admin" />,
              children: [
                {
                  path: 'admin',
                  element: <AdminDashboard />,
                  children: [
                    {
                      path: '',
                      element: <Dashboard />
                    },
                    {
                      path: 'tasks',
                      element: <AdminTasks />
                    }
                  ]
                }
              ]
            },
            {
              path: 'comments',
              element: <CommentSection />
            }
          ]
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
)