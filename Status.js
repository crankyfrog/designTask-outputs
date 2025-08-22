// Status.js
import React from 'react';
import PropTypes from 'prop-types';
import './Status.css';

const Status = ({ type }) => {
  return (
    <div className={`status status--${type}`}>
      {type}
    </div>
  );
};

Status.propTypes = {
  type: PropTypes.oneOf(['Positive', 'Unspecified', 'Operating', 'Caution', 'Negative']).isRequired,
};

export default Status;

// Usage
// <Status type="Positive" />
// <Status type="Unspecified" />
// <Status type="Operating" />
// <Status type="Caution" />
// <Status type="Negative" />