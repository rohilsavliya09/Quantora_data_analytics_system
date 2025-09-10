import { createContext, useState } from 'react';

const PriceContext = createContext();

const PriceProvider = ({ children }) => {
  
  const [price, setPrice] = useState(0);

  return (
    <PriceContext.Provider value={{ price, setPrice }}>
      {children}
    </PriceContext.Provider>
  );
};

export { PriceContext, PriceProvider };
