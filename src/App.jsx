
import Main from "./components/home/Main";

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import PropertyList from "./components/home/PropertyList"
import PropertyListing from "./components/propertyListing/PropertyListing";

import Login from "./components/user/Login";
import Signup from "./components/user/Signup";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { userActions } from "./store/User/user-slice";
import { currentUser } from "./store/User/user-action";
import Profile from "./components/user/Profile";
import EditProfile from "./components/user/EditProfile";

import BookingDetails from "./components/myBookings/BookingDetails";
import MyBookings from "./components/myBookings/MyBookings";
import Payment from "./components/payment/Payment"
import NotFound from "./components/NotFound"
import Accomodation from "./components/accomodation/Accomodation"
import AccomodationForm from "./components/accomodation/AccomodationForm";
import ForgetPassword from "./components/user/ForgetPassword";
import ResetPassword from "./components/user/ResetPassword";
import UpdatePassword from "./components/user/UpdatePassword";
import LoadingSpinner from "./components/LoadingSpinner";

function App() {
  const dispatch = useDispatch();
  const { errors, user, loading, hasCheckedAuth } = useSelector((state) => state.user)
  useEffect(() => {
    const token = window.localStorage.getItem('homelyhub_token');
    if (token) {
      dispatch(currentUser());
    } else {
      dispatch(userActions.getLogout(null));
    }
  }, [dispatch]);
  useEffect(() => {
    if (errors) dispatch(userActions.clearErrors());
  }, [dispatch, errors]);

  const protectedPage = (page) =>
    !hasCheckedAuth || loading ? <LoadingSpinner /> : user ? page : <Navigate to="/login" replace />;

  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Main />} >
            <Route index element={<PropertyList />} />
            <Route path="propertylist/:id" element={<PropertyListing />} />

            {/* user routes */}
            <Route path="login" element={user ? <Navigate to="/" replace /> : <Login />} />
            <Route path="signup" element={user ? <Navigate to="/" replace /> : <Signup />} />
            <Route path="user/forgotPassword" element={<ForgetPassword />} />
            <Route path="user/resetPassword/:token" element={<ResetPassword />} />
            <Route path="profile" element={protectedPage(<Profile />)} />
            <Route path="editprofile" element={protectedPage(<EditProfile />)} />
            <Route path="user/updatepassword" element={protectedPage(<UpdatePassword />)} />

            {/* Booking Route */}
            <Route path="user/mybookings" element={protectedPage(<MyBookings />)} />
            <Route path="user/mybooking/:bookingId" element={protectedPage(<BookingDetails />)} />

            {/* Payment Route */}
            <Route path="payment/:propertyId" element={protectedPage(<Payment />)} />

            {/* 404 Not Found */}
            <Route path="*" element={<NotFound />} />

            {/* Accomodation Routes */}
            <Route path="accomodation" element={protectedPage(<Accomodation />)} />
            <Route path="accomodationform" element={protectedPage(<AccomodationForm />)} />

          </Route>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
