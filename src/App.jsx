import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'


import Layout from './Components/Layout/Layout'
import Home from './Components/Home/Home'
import Register from './Components/Register/Register'
import Login from './Components/Login/Login'
import NotFound from './Components/NotFound/NotFound'
import Profile from './Components/Profile/Profile'
import { CounterContextProvider } from './Context/CounterContext'
import { UserContextProvider } from './Context/UserContext'
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute'
import { PostContextProvider } from './Context/PostContext'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import PostDetails from './Components/PostDetails/PostDetails'
import { Toaster } from 'react-hot-toast'
import Notifications from './Components/Notifications/Notifications'
import FollowSuggestions from './Components/FollowSuggestions/FollowSuggestions'
import SavedPosts from './Components/SavedPosts/SavedPosts'
import FollowingUsers from './Components/FollowingUsers/FollowingUsers'
import UserProfile from './Components/UserProfile/UserProfile'

function App() {
  // اخدت instance منها 
  let query = new QueryClient()


  let routes = createBrowserRouter([
    {
      path: '', element: <Layout />, children: [
        {
          index: true, element: <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        },
        { path: "login", element: <Login /> },
        { path: "register", element: <Register /> },
        {
          path: "profile", element: <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        },
        {
          path: "postDetails/:id", element: <ProtectedRoute>
            <PostDetails />
          </ProtectedRoute>
        },
        {
          path: "notifications",
          element: <ProtectedRoute>

            <Notifications />,
          </ProtectedRoute>
        },
        {
          path: "followSuggestions",
          element: <ProtectedRoute>

            <FollowSuggestions />,
          </ProtectedRoute>
        },

        ///////////////////////////////////////

        {
          path: "SavedPosts",
          element:
            <ProtectedRoute>
              <SavedPosts />
            </ProtectedRoute>

        },

        {
          path: "FollowingUsers",
          element:
            <ProtectedRoute>
              <FollowingUsers />
            </ProtectedRoute>

        },

        {
          path: "userProfile/:id",
          element: 
            <ProtectedRoute>
              <UserProfile />
            </ProtectedRoute>
          
        },

        ////////////////////////////////////////
        { path: "*", element: <NotFound /> },
      ]
    }
  ])

  return (
    <>
      <UserContextProvider>
        <PostContextProvider>
          <CounterContextProvider>

            <QueryClientProvider client={query}>
              <RouterProvider router={routes}></RouterProvider>
              <Toaster />
              <ReactQueryDevtools>

              </ReactQueryDevtools>

            </QueryClientProvider>
          </CounterContextProvider>
        </PostContextProvider>
      </UserContextProvider>
    </>
  )
}

export default App
