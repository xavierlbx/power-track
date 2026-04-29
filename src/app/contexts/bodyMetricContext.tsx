import React, { createContext, useState, ReactNode, useEffect } from "react";

interface Detail{
  id?: number,
  type: number,
  value: number
}

interface BodyMetricData {
  id: number,
  age: string;
  height: string;
  weight: string;
  type: number;
  details: Detail[]
}

interface BodyMetricContextType {
  bodyMetricData: BodyMetricData;
  setBodyMetricData: React.Dispatch<React.SetStateAction<BodyMetricData>>;
  addOrUpdateDetail: (type: number, value: number) => void;
}

export const BodyMetricContext = createContext<BodyMetricContextType | undefined>(undefined);

interface BodyMetricContextProviderProps {
  children: ReactNode;
}

export const BodyMetricContextProvider: React.FC<BodyMetricContextProviderProps> = ({ children }) => {
  const [bodyMetricData, setBodyMetricData] = useState<BodyMetricData>({
    id: 0,
    age: '',
    height: '',
    weight: '',
    type: 3,
    details: []
  });

  const addOrUpdateDetail = (type: number, value: number) => {
    setBodyMetricData((prevData) => {
      if (isNaN(value) || value == undefined) value = 0;
  
      const existingDetailIndex = prevData.details.findIndex((detail) => detail.type === type);
  
      if (existingDetailIndex !== -1) {
        const updatedDetails = [...prevData.details];
        updatedDetails[existingDetailIndex] = { ...updatedDetails[existingDetailIndex], type, value };
        return { ...prevData, details: updatedDetails };
      }
  
      return { 
        ...prevData, 
        details: [...prevData.details, { type, value }] 
      };
    });
  };
  
  return (
    <BodyMetricContext.Provider value={{ bodyMetricData, setBodyMetricData, addOrUpdateDetail }}>
      {children}
    </BodyMetricContext.Provider>
  );
};
