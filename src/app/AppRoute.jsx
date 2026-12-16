import React from 'react'
import {createBrowserRouter,RouterProvider} from "react-router"
import MainLayout from '../Layout/MainLayout'
import Home from '../pages/Home'
import Flowers from '../pages/Flowers'
import Tents from '../pages/Tents'
import SplashLayout from '../Layout/SplashLayout'

const AppRoute = () => {
    const router=createBrowserRouter([

        {

            element:<SplashLayout/>,children:[
                    {
        path:"/",
        element:<MainLayout/>,
        children:[
            {
                path:"",
                element:<Home/>
            },

            {
                path:"flowers",
                element:<Flowers/>
            },


             {
                path:"tents",
                element:<Tents/>
            },
        ]
    }
            ]
        }
    ])
  return (<RouterProvider router={router}></RouterProvider> )
}

export default AppRoute