import { createBrowserRouter, type RouteObject } from "react-router-dom";
import RootLayout from "./pages/root";
import HomePage from "./pages/HomePage/HomePage";
import UsersPage, { userLoader} from "./pages/Users/UsersPage";
import Favorite from "./pages/Favorites/Favorite";
import UsersDetailPage, { userDetailLoader } from "./pages/Users/UsersDetailPage";
import UserPosts, { userPostsLoader } from "./pages/Users/UserPosts";
import UserAlbums, { userAlbumsLoader } from "./pages/Users/UserAlbums";
import Todos, { todosLoader } from "./pages/Users/Todos";




const routes: RouteObject[] = [
    {
        path: "/",
        element: <RootLayout />,
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: "users",
                element: <UsersPage />,
                loader: userLoader,
            },
            {
                path: "favorites",
                element: < Favorite />
            },
            {
                path:"users/:userId",
                element: <UsersDetailPage />,
                loader: userDetailLoader,
                children:[
                    {
                        path:"posts",
                        element: <UserPosts />,
                        loader: userPostsLoader
                    },
                    {
                        path:"albums",
                        element: <UserAlbums />,
                        loader: userAlbumsLoader
                    },
                    {
                        path:"todos",
                        element: <Todos />,
                        loader: todosLoader
                    }

                ]
            }
           
        ]

    }
];



export const router = createBrowserRouter(routes);