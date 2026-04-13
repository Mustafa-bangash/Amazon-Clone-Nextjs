import React from "react";
import ProductCard from "./ProductCard";

const SearchResults = ({ filterData }: { filterData: any }) => {
  return (
    <div className="w-[80%] mx-auto">
      <div className="mt-10">
        <div>
          <h1>Results {filterData.length}</h1>
          <p>
            Price may differ according to the size and color and check each
            product page for other buying option
          </p>
        </div>
        <div className="grid grid-cols-5 mt-9">
          {filterData.map((val: any) => {
            return (
              <div key={val.id} className="mb-6">
                <ProductCard products={val} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SearchResults;
