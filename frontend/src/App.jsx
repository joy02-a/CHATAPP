// import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/react'
// import { Button } from '@heroui/react';
import { WallpaperProvider } from "./context/WallpaperContext";
import { ThemeProvider } from "./context/ThemeContext";
import {Navigate, Route, Routes} from "react-router";
import ChatPage from './pages/ChatPage';
import AuthPage from './pages/AuthPage';
import { useAuth } from '@clerk/react';
import PageLoader from './components/PageLoader';
import { UseAuthStore } from './store/UseAuthStore.js';
import { useEffect } from 'react';
import {Toaster} from "react-hot-toast";


function App() {

  const {isSignedIn, isLoaded} = useAuth();

  // const {checkAuth,isCheckingAuth, clearAuth} = useAuthStore();
  const clearAuth = UseAuthStore((state) => state.clearAuth);
  const checkAuth = UseAuthStore((state) => state.checkAuth);
  const isCheckingAuth = UseAuthStore((state) => state.isCheckingAuth);

  useEffect(() => {
    if(!isLoaded) return;

    if(!isSignedIn) checkAuth();
    else clearAuth();


  }, [checkAuth, clearAuth, isLoaded, isSignedIn])
  

  if(!isLoaded || (isSignedIn && isCheckingAuth)) return <PageLoader />

  return (
    <ThemeProvider>
      <WallpaperProvider>
        <Routes>
          <Route path="/" element={isSignedIn ? <ChatPage /> : <Navigate to={"/auth"} replace/>}/>
          <Route path="/auth" element={!isSignedIn ? <AuthPage /> : <Navigate to={"/"} replace />}/>
        </Routes>

        <Toaster />
      </WallpaperProvider>
    </ThemeProvider>
  )
}

export default App
