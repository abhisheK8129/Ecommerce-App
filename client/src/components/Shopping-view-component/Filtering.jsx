import { FilterOptions } from "@/config";
import React, { Fragment } from "react";
import { Label } from "../ui/label";
import { Checkbox } from "../ui/checkbox";
import { Separator } from "../ui/separator";

const FilterBasedOnProduct = ({filters, handleFilters}) => {
  return (
    <div className="bg-cyan-900  text-white rounded-lg shadow-sm">
      <div className="p-4 border-b">
        <h2 className="text-lg font-extrabold">Filters</h2>
      </div>
      <div className="p-4 space-y-5 cursor-pointer">
        {Object.keys(FilterOptions).map((itemsForFilter) => (
          <Fragment>
            <div>
              <h3 className="text-base  mb-2 font-bold">{itemsForFilter}</h3>
              <div className="grid gap-2">
                {FilterOptions[itemsForFilter].map((options) => (
                  <Label key={options.id} className="flex items-center cursor-pointer font-bold">
                    <Checkbox
                    checked = {
                      filters && Object.keys(filters).length > 0 && 
                      filters[itemsForFilter] && 
                      filters[itemsForFilter].indexOf(options.id) > -1
                    }
                     onCheckedChange={()=>handleFilters(itemsForFilter,options.id)} />

                    {options.label}
                  </Label>
                ))}
              </div>
            </div>
            <Separator />
          </Fragment>
        ))}
      </div>
    </div>
  );
};

export default FilterBasedOnProduct;
