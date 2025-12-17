import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider
} from "react-router";
import Root from './components/Root/Root.jsx';
import Home from './components/Home/Home.jsx';
import Mobiles from './components/Mobiles/Mobiles.jsx';
import Laptops from './components/Laptops/Laptops.jsx';
import Users from './components/Users/Users.jsx';
import Users2 from './components/Users2/Users2.jsx';
import UserDetails from './components/UserDetails/UserDetails.jsx';
import Posts from './components/Posts/Posts.jsx';
import PostDetail from './components/PostDetail/PostDetail.jsx';


const usersPromise = fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json());
// const ErrorPage = () => <h3>404 not found</h3>
const router = createBrowserRouter([

  {
    path: '/',
    Component: Root,
    // errorElement: <ErrorPage/>,
    children: [
      { index: true, Component: Home },
      { path: 'mobiles', Component: Mobiles },
      { path: 'laptops', Component: Laptops },
      {
        path: 'users',
        loader: () => fetch('https://jsonplaceholder.typicode.com/users'),
        Component: Users
      },
      {
        path: 'users2',
        element: <Suspense fallback={<span>Loading...</span>}>
          <Users2 usersPromise={usersPromise}></Users2>
        </Suspense>
      },
      {
        path: 'users/:userId',
        loader: ({ params }) => fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
        Component: UserDetails
      },
      {
        path: 'posts',
        loader: () => fetch('https://jsonplaceholder.typicode.com/posts'),
        Component: Posts
      },
      {
      path: 'posts/:postId',
      loader: ({ params }) => fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`)  ,
      Component: PostDetail
      },
      // {
      //   path: '*',
      //   element: <h3>Not Found : 404 Status</h3>
      // }
  ]},
  
  
  {
    path: 'About',
    element: <div>Here includes about me</div>
  },
  {
    path: 'blogs',
    element: <div>All my blogs</div>
  },
  {
    path: 'app',
    Component: App
  },
  {
    path: '*',
    element: <h3>Not Found : 404 Status</h3>
  }

])


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
)
