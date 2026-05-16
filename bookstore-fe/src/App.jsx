import { BrowserRouter, Route, Routes } from "react-router-dom";
import { RequireAdmin, RequireAuth } from "./components/ProtectedRoute";

// Auth
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";

// Public
import Home from "./pages/public";
import Books from "./pages/public/books";
import ShowBook from "./pages/public/books/show";
import Contact from "./pages/public/contact";

// Customer
import CartIndex from "./pages/customer/carts";
import TransactionIndex from "./pages/customer/transactions";

// Admin
import Dashboard from "./pages/admin";
import AdminBooks from "./pages/admin/books";
import BookCreate from "./pages/admin/books/create";
import BookEdit from "./pages/admin/books/edit";
import AdminGenres from "./pages/admin/genres";
import GenreCreate from "./pages/admin/genres/create";
import GenreEdit from "./pages/admin/genres/edit";
import AdminAuthors from "./pages/admin/authors";
import AuthorCreate from "./pages/admin/authors/create";
import AuthorEdit from "./pages/admin/authors/edit";
import AdminUsers from "./pages/admin/users";
import AdminContactMessages from "./pages/admin/contact-messages";
import AdminContactMessageShow from "./pages/admin/contact-messages/show";
import AdminTransactions from "./pages/admin/transactions";

// Layouts
import AuthLayout from "./layouts/auth";
import PublicLayout from "./layouts/public";
import AdminLayout from "./layouts/admin";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* AUTH */}
        <Route path="/" element={<AuthLayout />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>

        {/* PUBLIC */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />

          <Route path="books">
            <Route index element={<Books />} />
            <Route path="show/:id" element={<ShowBook />} />
          </Route>

          <Route path="contact" element={<Contact />} />
          <Route path="cart" element={<CartIndex />} />

          <Route
            path="transactions"
            element={
              <RequireAuth>
                <TransactionIndex />
              </RequireAuth>
            }
          />
        </Route>

        {/* ADMIN */}
        <Route
          path="admin"
          element={
            <RequireAdmin>
              <AdminLayout />
            </RequireAdmin>
          }
        >
          <Route index element={<Dashboard />} />

          <Route path="users">
            <Route index element={<AdminUsers />} />
          </Route>

          <Route path="transactions">
            <Route index element={<AdminTransactions />} />
          </Route>

          <Route path="contact-messages">
            <Route index element={<AdminContactMessages />} />
            <Route path=":id" element={<AdminContactMessageShow />} />
          </Route>

          <Route path="books">
            <Route index element={<AdminBooks />} />
            <Route path="create" element={<BookCreate />} />
            <Route path="edit/:id" element={<BookEdit />} />
          </Route>

          <Route path="genres">
            <Route index element={<AdminGenres />} />
            <Route path="create" element={<GenreCreate />} />
            <Route path="edit/:id" element={<GenreEdit />} />
          </Route>

          <Route path="authors">
            <Route index element={<AdminAuthors />} />
            <Route path="create" element={<AuthorCreate />} />
            <Route path="edit/:id" element={<AuthorEdit />} />
          </Route>
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;