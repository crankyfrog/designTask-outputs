// Status.stories.js
import React from 'react';
import Status from './Status';

export default {
  title: 'Status',
  component: Status,
};

export const Positive = () => <Status type="Positive" />;
export const Unspecified = () => <Status type="Unspecified" />;
export const Operating = () => <Status type="Operating" />;
export const Caution = () => <Status type="Caution" />;
export const Negative = () => <Status type="Negative" />;