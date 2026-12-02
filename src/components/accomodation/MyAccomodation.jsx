import React from "react";

const MyAccomodation = ({ accomodation }) => {
  return (
    <div className="accommodation-list">
      {accomodation.map((accomodation) => (
        <article className="myaccomodation-container" key={accomodation._id}>
          <div className="myaccomodation-image-container">
            <img
              className="myaccomodation-img"
              src={accomodation.images?.[0]?.url || "/assets/property2.webp"}
              alt={accomodation.propertyName}
            />
          </div>
          <div className="myaccomodation-information">
            <h6 className="myaccomodation-hotel-name">
              {accomodation.propertyName}
            </h6>
            <div className="stay-information">
              <span className="info">
                <span className="material-symbols-outlined icon">calendar_month</span>
                Check-in: {accomodation.chekInTime || "11:00"}
              </span>
              <span className="material-symbols-outlined icon accommodation-arrow">arrow_forward</span>
              <span className="info">
                <span className="material-symbols-outlined icon">calendar_month</span>
                Check-out: {accomodation.chekOutTime || "13:00"}
              </span>
            </div>
            <p className="myaccomodation-city">City: {accomodation.address?.city || "India"}</p>
            <p className="myaccomodation-guest">Maximum guests: {accomodation.maximumGuest}</p>
            <h5 className="myaccomodation-price">
              <span className="material-symbols-outlined">payments</span>
              <span>Price per night</span>
              <strong>&#8377; {Number(accomodation.price).toLocaleString("en-IN")}</strong>
            </h5>
          </div>
        </article>
      ))}
    </div>
  );
};

export default MyAccomodation;
