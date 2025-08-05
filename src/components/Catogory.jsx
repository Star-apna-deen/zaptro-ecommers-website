import { useEffect } from "react";
//import { getData } from "./context/DataContext";
import { useNavigate } from "react-router-dom";
import { getData } from "./context/DataContext";

const Catogory = () => {
  //const { catogeryOnlyData } = getData();
  const navigate = useNavigate();
  const { data } = getData();

  const getUniqueCategory = (data, property) => {
    let newVAL = data?.map((curElem) => {
      return curElem[property];
    });
    newVAL = [...new Set(newVAL)]; //unique cetegory milegi
    return newVAL;
  };

  const catogeryOnlyData = getUniqueCategory(data, "category");

  return (
    <div className="bg-[#101829] ">
      <div className="max-w-7xl mx-auto flex flex-wrap gap-4 items-center justify-center md:justify-around py-7 px-4">
        {catogeryOnlyData.map((item, index) => {
          return (
            <div key={index}>
              <button
                onClick={() => navigate(`/category/${item}`)}
                className="uppercase bg-gradient-to-r from-red-500 to-purple-500 text-white py-1 px-3 rounded-md cursor-pointer"
              >
                {item}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Catogory;
