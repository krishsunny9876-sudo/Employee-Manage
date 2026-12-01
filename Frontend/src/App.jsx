import { Outlet } from 'react-router-dom'
import UseUsers from './hooks/UseUsers';
import { useEffect } from 'react';
import './assets/style.css'
import { UserContextProvider } from './hooks/UseContext';
import Loadings from './components/Loadings';
import { useState } from 'react';

function App() {

  const {
    addData,
    userGet,
    loading,
    user1,
    setUser1,
    getProfile,
    userRequestAdd,
    userRequestUpdate,
    userRequestDelete,
    adminCheck,
    checkAdmin,
    addAdmin,
    getManagerData,
    managerLoading,
    setStatus,
    getAdminData,
    managerTaskAdd,
    managerTaskEdit,
    managerTaskDelete,
    allTaskGet,
    commentAdd,
    commentDelete,
    commentEdit,
    editUserWorkRole,
    editUserScore
  } = UseUsers()

  //Default data
  const [taskCurrent, setTaskCurrent] = useState(null)

  //fetch whole data and current data
  useEffect(() => {
    async function call() {
      await getProfile()
      await checkAdmin()
    }

    call()
  }, [])

  return (
    <UserContextProvider value={{
      user1, setUser1,
      addData,
      userGet,
      loading,
      userRequestAdd,
      getProfile,
      userRequestUpdate,
      userRequestDelete,
      adminCheck,
      addAdmin,
      getManagerData,
      managerLoading,
      setStatus,
      getAdminData,
      managerTaskAdd,
      managerTaskEdit,
      managerTaskDelete,
      allTaskGet,
      taskCurrent,
      setTaskCurrent,
      commentDelete,
      commentAdd,
      commentEdit,
      editUserWorkRole,
      editUserScore
    }}>
      {loading ? <Loadings /> : <Outlet />}
    </UserContextProvider>
  )
}

export default App