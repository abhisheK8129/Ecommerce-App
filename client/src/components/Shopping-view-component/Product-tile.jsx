import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { brandInUpperCase, categoryInUpperCase } from "@/config";
import React from "react";

const ShoppingProductTile = ({
  product,
  handleAddToCart,
  toHandleTheProductDetails,
}) => {
  return (
    <Card className="bg-shopCard border-1 mt-5  border-black  max-w-sm ">
      <div onClick={() => toHandleTheProductDetails(product?._id)}>
        <CardContent className="relative">
          <img
            src={product?.image}
            alt={product?.title}
            className="w-full h-[150px] object-cover rounded-lg"
          />
          {product?.totalStock === 0 ? (
            <Badge className="absolute top-10 left-10 bg-red-400 hover:bg-red-600">
              Out of stock
            </Badge>
          ) : product?.totalStock < 10 ? (
            <Badge className="absolute top-1 left-40 bg-red-400 hover:bg-red-600">
              {`Only ${product.totalStock} items left`}
            </Badge>
          ) : null}
          {product?.salePrice > 0 ? (
            <Badge className="absolute top-10 left-10 bg-red-400 hover:bg-red-600">
              In Sale 
            </Badge>
          ) : null}
        </CardContent>
        <CardContent>
          <h2 className="text-xl font-bold mb-2">{product?.title}</h2>
          <div className="flex  justify-between items-center mb-2">
            <span className="text-sm  font-bold text-muted-foreground">
              {categoryInUpperCase[product?.category]}
            </span>
            <span className="font-bold text-sm text-muted-foreground">
              {brandInUpperCase[product?.brand]}
            </span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span
              className={`text-lg font-semibold text-primary ${
                product.salePrice > 0 ? "line-through" : ""
              }`}
            >
              ${product?.price}
            </span>
            {product?.salePrice > 0 ? (
              <span className="text-lg font-semibold text-primary">
                ${product?.salePrice}
              </span>
            ) : null}
          </div>
        </CardContent>
      </div>
      <CardFooter>
        {product?.totalStock === 0 ? (
          <Button className="w-full opacity-60 cursor-not-allowed">
            Out of Stock
          </Button>
        ) : (
          <Button
            onClick={() => handleAddToCart(product?._id, product?.totalStock)}
            className="w-full"
          >
            Add to cart
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export default ShoppingProductTile;
