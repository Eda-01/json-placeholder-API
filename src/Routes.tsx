import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./pages/root";
import HomePage from "./pages/HomePage/HomePage";
import UsersPage, { userLoader } from "./pages/Users/UsersPage";
import Favorite from "./pages/Favorites/Favorite";
import UsersDetailPage, { userDetailLoader } from "./pages/Users/UsersDetailPage";
import UserPosts, { userPostsLoader } from "./pages/Users/UserPosts";
import PostDetail, { postDetailLoader } from "./pages/Users/PostDetail";
import UserAlbums, { userAlbumsLoader } from "./pages/Users/UserAlbums";
import AlbumDetail, { albumDetailLoader } from "./pages/Users/AlbumsDetail";
import Todos, { todosLoader } from "./pages/Users/Todos";
import TodosDetail, { todoDetailLoader } from "./pages/Users/TodosDetail";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children: [
            { index: true, element: <HomePage /> },
            { path: "users", element: <UsersPage />, loader: userLoader },
            { path: "favorites", element: <Favorite /> },
            {
                path: "users/:userId",
                element: <UsersDetailPage />,
                loader: userDetailLoader,
                children: [
                    { path: "posts", element: <UserPosts />, loader: userPostsLoader },
                    { path: "posts/:postId", element: <PostDetail />, loader: postDetailLoader },
                    { path: "albums", element: <UserAlbums />, loader: userAlbumsLoader },
                    { path: "albums/:albumId", element: <AlbumDetail />, loader: albumDetailLoader },
                    { path: "todos", element: <Todos />, loader: todosLoader },
                    { path: "todos/:todoId", element: <TodosDetail />, loader: todoDetailLoader },
                ],
            },
        ],
    },
]);
