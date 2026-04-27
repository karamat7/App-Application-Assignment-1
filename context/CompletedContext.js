import React, { createContext, useState } from 'react';

export const CompletedContext = createContext();

export const CompletedProvider = ({ children }) => {
  const [completed, setCompleted] = useState([]);

  return (
    <CompletedContext.Provider value={{ completed, setCompleted }}>
      {children}
    </CompletedContext.Provider>
  );
};
