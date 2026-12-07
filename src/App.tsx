import AdminMain from "./components/admin/AdminMain";
import AdminAddCountries from "./components/admin/AdminAddCountries";
import AdminCountries from "./components/admin/AdminCountries";
import AdminUsers from "./components/admin/AdminUsers";
import CountryDetailPage from "./pages/CountryDetailPage";
import HomePage from "./pages/HomePage";
import Login from "./pages/Login";
import NotFoundPage from "./pages/NotFoundPage";
import ProfilePage from "./pages/ProfilePage";
import Register from "./pages/Register";
import { Route, Routes } from "react-router-dom";
import AdminRoute from "./components/admin/AdminRoute";
import useAuth from "./hooks/useAuth";
import Header from "./components/navigation/Header";

function App() {
  const { user } = useAuth();

  return (
    <>
      <Header></Header>
      <Routes>
        <Route path="/" element={<HomePage></HomePage>}></Route>
        <Route path="/login" element={<Login></Login>}></Route>
        <Route path="/register" element={<Register></Register>}></Route>
        <Route
          path={`/country-details/:id`}
          element={<CountryDetailPage></CountryDetailPage>}
        ></Route>

        {user && (
          <Route path="/profile" element={<ProfilePage></ProfilePage>}></Route>
        )}
        <Route path="*" element={<NotFoundPage></NotFoundPage>}></Route>

        <Route element={<AdminRoute></AdminRoute>}>
          <Route path="/admin-panel" element={<AdminMain></AdminMain>}></Route>
          <Route
            path="/admin-panel/countries"
            element={<AdminCountries></AdminCountries>}
          ></Route>
          <Route
            path="/admin-panel/users"
            element={<AdminUsers></AdminUsers>}
          ></Route>
          <Route
            path="/admin-panel/add-country"
            element={<AdminAddCountries></AdminAddCountries>}
          ></Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
