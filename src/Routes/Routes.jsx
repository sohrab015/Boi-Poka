import React from 'react';

import { createBrowserRouter } from "react-router";
import Root from '../Pages/Root/Root';
import ErrorPage from '../Pages/ErrorPages/ErrorPage';
import Home from '../Pages/Home/Home';
import About from '../Pages/About/About';
import BookDetails from '../Pages/BookDetails/BookDetails';
import ReadList from '../Pages/ReadList/ReadList';
import PagesToRead from '../Pages/PagesToRead/PagesToRead';

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
        {
            index: true,
            loader: () => fetch('/booksData.json').then(res => res.json()),
            Component: Home,
        },
        {
            path: "about",
            Component: About,
        },
        {
            path: "/bookDetails/:id",
            Component: BookDetails,
            loader: () => fetch('/booksData.json').then(res => res.json()),
        },
        {
            path: "/readList",
            Component: ReadList,
            loader: () => fetch('/booksData.json').then(res => res.json()),
        },
        {
            path: "/pagesToRead",
            Component: PagesToRead,
            loader: () => fetch('/booksData.json').then(res => res.json()),
        }
    ]
  },
]);