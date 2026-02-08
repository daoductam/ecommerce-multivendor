import React from "react";
import { useAppSelector } from "../../../../State/Store";


const gridClasses = [
  "col-span-3 row-span-12",
  "col-span-2 row-span-6",
  "col-span-4 row-span-6",
  "col-span-3 row-span-12",
  "col-span-4 row-span-6",
  "col-span-2 row-span-6",
];

const CategoryGrid = () => {
    const {customer}=useAppSelector(store=>store);
  return (
    <div className="grid gap-4 grid-rows-12 grid-cols-12 lg:h-[600px] px-5 lg:px-20">
      {customer.homePageData?.grid?.slice(0, 6).map((item, index) => (
        <div
          key={index}
          className={`${gridClasses[index]} text-white cursor-pointer`}
        >
          <img
            className="w-full h-full object-cover object-top rounded-md transform hover:scale-105 transition-transform duration-300"
            src={item.image}
            alt={item.name}
          />
        </div>
      ))}
    </div>
  );
};

export default CategoryGrid;
