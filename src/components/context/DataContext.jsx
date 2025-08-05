import axios from "axios";
import { createContext, useContext, useState } from "react";

export const DataContext = createContext(null);
export const DataProvider = ({ children }) => {
  const [data, setData] = useState();

  //   fetching all product for api
  const fetchAllProducts = async () => {
    try {
      const res = await axios.get(
        `https://fakestoreapi.in/api/products?limit=150`
      );
      //console.log(res);
      const productsData = res.data.products;
      setData(productsData);
    } catch (error) {
      console.log(error);
    }
  };

  const getUniqueCategory = (data, property) => {
    let newVAL = data?.map((curElem) => {
      return curElem[property];
    });
    newVAL = ["All", ...new Set(newVAL)]; //unique cetegory milegi
    return newVAL;
  };

  const catogeryOnlyData = getUniqueCategory(data, "category");
  const brandOnlyData = getUniqueCategory(data, "brand");
  //console.log(catogeryOnlyData);

  return (
    <DataContext.Provider
      value={{
        data,
        setData,
        fetchAllProducts,
        catogeryOnlyData,
        brandOnlyData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};
//custom hook
export const getData = () => useContext(DataContext);
