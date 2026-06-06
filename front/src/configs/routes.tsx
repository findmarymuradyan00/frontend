import { createBrowserRouter } from "react-router-dom";
import { Signin } from "../pages/main/signin/index";
import { Signup } from "../pages/main/signup/index";
import { AuthLayout } from "../pages/auth/auth-layout";
import { Profile } from "../pages/auth/profile";
import { Settings } from "../pages/auth/settings";
import { Followers } from "../pages/auth/followers";
import { Followings } from "../pages/auth/followings";
import { Posts } from "../pages/auth/posts";
import { Messages } from "../pages/auth/messages";
import { UserAccount } from "../pages/auth/account";

export const routes = createBrowserRouter([
    {
        path:"/",
        element:<Signin/>
    },
    {
        path:"/login",
        element:<Signin/>
    },{
        path:"/signup",
        element:<Signup/>
    },{
        path:"/profile",
        element:<AuthLayout/>,
        children:[
            {path:"", element:<Profile/>},
            {path:"settings", element:<Settings/>},
            {path:"followers", element:<Followers/>},
            {path:"posts", element:<Posts/>},
            {path:"messages", element:<Messages/>},
            {path:"followings", element:<Followings/>},
            {path:":username", element:<UserAccount/>},
            
        ]
    }
    
])