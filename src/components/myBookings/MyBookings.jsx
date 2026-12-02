import React, { useEffect } from "react";
import ProgressSteps from "../ProgressSteps";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchBookingDetails,
  fetchUserBookings,
} from "../../store/Booking/booking-action";
import LoadingSpinner from "../LoadingSpinner";

const MyBookings = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { bookings, loading } = useSelector((state) => state.booking);

  useEffect(() => {
    dispatch(fetchUserBookings());
  }, [dispatch])

  const handleBookingClick = (bookingId) => {
    dispatch(fetchBookingDetails(bookingId));
    navigate(`/user/mybooking/${bookingId}`);
  }

  if (bookings.length === 0 && !loading) {
    return (
      <div className="d-flex justify-content-center align-items-center"
        style={{ height: "80vh" }}>
        <h3>Nothing booked yet</h3>
      </div>
    )
  }

  return (
    <>
      <ProgressSteps />
      <div className="wow">
        {loading && <LoadingSpinner />}
        {!loading &&
          bookings.length > 0 &&
          bookings.map((booking) => {
            const nights =
              booking.numberOfnights ??
              (booking.fromDate && booking.toDate
                ? Math.max(
                    1,
                    Math.ceil(
                      (new Date(booking.toDate) - new Date(booking.fromDate)) /
                        (1000 * 60 * 60 * 24)
                    )
                  )
                : 0);
            const propertyImage =
              booking.property?.images?.[0]?.url ||
              "/assets/property2.webp";
            return (
            <div
              className="main-container"
              onClick={() => handleBookingClick(booking._id)}
              key={booking._id}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  handleBookingClick(booking._id);
                }
              }}
            >
              <article className="mybookings-container">
                <div className="image-container">
                  <img
                    className="booking-img"
                    src={propertyImage}
                    alt={booking.property?.propertyName || "Booked property"}
                  />
                </div>
                <div className="booking-information">
                  <h6 className="hotel-name">
                    {booking.property.propertyName}
                  </h6>
                  <div className="stay-information">
                    <span className="info">
                      <span className="material-symbols-outlined icon">
                        bedtime
                      </span>
                      {nights} {nights === 1 ? "night" : "nights"}
                    </span>
                    <span className="info">
                      <span className="material-symbols-outlined icon">
                        calendar_month
                      </span>
                      {new Date(booking.fromDate).toLocaleDateString("en-IN")}
                    </span>
                    <span className="material-symbols-outlined icon booking-arrow">
                      arrow_forward
                    </span>
                    <span className="info">
                      <span className="material-symbols-outlined icon">
                        calendar_month
                      </span>
                      {new Date(booking.toDate).toLocaleDateString("en-IN")}
                    </span>
                  </div>
                  <h5 className="booking-price">
                    <span className="material-symbols-outlined">payments</span>
                    <span>Total price</span>
                    <strong>&#8377; {Number(booking.price).toLocaleString("en-IN")}</strong>
                  </h5>
                </div>
              </article>
            </div>
            );
          })}
      </div>
    </>
  );
};

export default MyBookings;
