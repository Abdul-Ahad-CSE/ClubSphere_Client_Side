import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../Pages/Home/Home/Home";
import InfiniteFocusCarousel from "../Pages/Home/InfiniteFocusCarousel/InfiniteFocusCarousel";
import ClubDetails from "../Pages/Home/ClubDetails/ClubDetails";
import Error from "../Pages/Shared/Error/Error";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../Pages/Authentication/Login";
import Registration from "../Pages/Authentication/Registration";

export const router = createBrowserRouter([
  {
    path: "/",
   Component: RootLayout,
   children: [
    {
      index:true,
      Component: Home,
    },
    {
      path:"/infinite-focus-carousel",
      Component:InfiniteFocusCarousel,
     
    },
    {
      path:"/club-details/:_id",
      Component:ClubDetails,
     
    },
    {
      path:"/error",
      Component:Error,
     
    },
   ]
  },
  {
    path: "/auth",
    Component:AuthLayout,
    children:[
      {
        path:"/auth/login",
        Component:Login,
      },
      {
        path:"/auth/register",
        Component:Registration,
      }
    ]
  }
]);