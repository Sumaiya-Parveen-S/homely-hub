//rafce
import React from 'react';
import { Link } from 'react-router-dom';

import { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { propertyAction } from '../../store/Property/property-slice';
import { getAllProperties } from '../../store/Property/property-action';

const Card = ({ image, name, address, price, id }) => {
  return (
    <article className="property">
      <Link className="property-card-link" to={`/propertylist/${id}`} aria-label={`View ${name}`}>
          <img
            src={image}
            alt={name}
            onError={(event) => {
              event.currentTarget.src = '/assets/property2.webp';
            }}
          />
        <div className="property-card-body">
          <h4>{name}</h4>
          <div className="property-card-meta">
            <span>{address}</span>
            <strong>₹{price} <small>/ night</small></strong>
          </div>
        </div>
      </Link>
    </article>
  );
};

const PropertyList = () => {
  const [currentPage, setCurrentPage] = useState({ page: 1 });
  const dispatch = useDispatch();
  const { properties, totalProperties } = useSelector(
    (state) => state.properties
  );
  const lastPage = Math.ceil(totalProperties / 12);
  const propertyListRef = useRef(null);

  useEffect(() => {
    const fetchProperties = async (page) => {
      dispatch(propertyAction.updateSearchParams(page));
      dispatch(getAllProperties());
    };
    fetchProperties(currentPage);
  }, [currentPage, dispatch]);


  return (
    <>
      {properties.length === 0 ? (
        <p className="not_found">Property Not found</p>
      ) : (
        <div className="propertylist" ref={propertyListRef}>
          {properties.map((property) => (
            <Card
              key={property._id}
              id={property._id}
              image={property.images[0].url}
              name={property.propertyName}
              address={`${property.address.city}, ${property.address.state}, ${property.address.pincode}`}
              price={property.price}
            />
          ))}
        </div>
      )}
      <div className="pagination">
        <button
          className="previous_btn"
          onClick={() => setCurrentPage((prev) => ({ page: prev.page - 1 }))}
          disabled={currentPage.page === 1}
        >
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>

        <button
          className="next_btn"
          onClick={() => setCurrentPage((prev) => ({ page: prev.page + 1 }))}
          disabled={properties.length < 12 || currentPage.page === lastPage}
        >
          <span className="material-symbols-outlined">arrow_forward_ios</span>
        </button>
      </div>
    </>
  );
};

export default PropertyList;
