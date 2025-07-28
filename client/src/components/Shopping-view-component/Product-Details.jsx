import React, { useEffect, useState } from "react";
import { Dialog, DialogContent } from "../ui/dialog";
import { brandInUpperCase, categoryInUpperCase } from "@/config";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { StarIcon } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  toAddTheItemsIntoCart,
  toFetchTheItemsFromCart,
} from "@/Store/shopping/Cart-slice";
import { toast } from "sonner";
import { setProductDetails } from "@/Store/shopping/product-slice";
import { Label } from "../ui/label";
import RatingComponent from "../common/rating";
import { addReview, getTheReview } from "@/Store/shopping/Review-slice";

const ProductDetailsDialog = ({ open, setOpen, detailsOfProducts }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { cartList } = useSelector((state) => state.shopCart);
  const [reviewMsg, setReviewMsg] = useState("");
  const [rating, setRating] = useState(0);
  const { reviews } = useSelector((state) => state.reviewSlice);

  function handleRatingChange(getRating) {
    setRating(getRating);
  }

  function handleAddReview() {
    dispatch(
      addReview({
        productId: detailsOfProducts?._id,
        userId: user?.id,
        username: user?.username,
        reviewMessage: reviewMsg,
        reviewValue: rating,
        title: detailsOfProducts?.title,
      })
    ).then((data) => {
      if (data.payload.success) {
        setRating(0);
        setReviewMsg("");
        dispatch(getTheReview(detailsOfProducts?._id));
        toast("review added Successfully");
      }
    });
  }

  useEffect(() => {
    if (detailsOfProducts !== null)
      dispatch(getTheReview(detailsOfProducts?._id));
  }, [detailsOfProducts]);

  function handleAddToCart(getCurrentProductId, getTotalStock) {
    let getTheCartList = cartList.items || [];
    if (getTheCartList.length) {
      const indexOfCurrentCartList = getTheCartList.findIndex(
        (item) => item.productId === getCurrentProductId
      );
      if (indexOfCurrentCartList > -1) {
        const getQuantity = getTheCartList[indexOfCurrentCartList].quantity;
        if (getQuantity === getTotalStock) {
          toast(`Product is out of stock `, {
            style: {
              backgroundColor: "#EA2F14 ",
              color: "white",
              border: "none",
            },
          });
          return;
        }
      }
    }
    dispatch(
      toAddTheItemsIntoCart({
        userId: user?.id,
        productId: getCurrentProductId,
        quantity: 1,
      })
    ).then((data) => {
      if (data?.payload?.success) {
        dispatch(toFetchTheItemsFromCart(user?.id));
        toast("Product Added Successfully");
      }
    });
  }

  function productDetailsDialog() {
    dispatch(setProductDetails());
    setOpen(false);
    setRating(0);
    setReviewMsg("");
  }

  const averageReview = reviews && reviews.length > 0 ? 
      reviews.reduce((sum, reviewItem) => sum + reviewItem.reviewValue, 0) / reviews.length : 0

  return (
    <Dialog open={open} onOpenChange={() => productDetailsDialog()}>
      <DialogContent className="grid grid-cols-2 gap-8 sm:p-12 max-w-[90vw] sm:max-w-[80vw] lg:max-w-[70vw]">
        <div className="relative overflow-hidden rounded-lg">
          <img
            src={detailsOfProducts?.image}
            alt={detailsOfProducts?.title}
            width={600}
            height={600}
            className="aspect-square w-full object-cover"
          />
        </div>
        <div className="">

          <div>
            <h1 className="text-3xl font-extrabold mr-5">
              {detailsOfProducts?.title}
            </h1>
            <p className="text-muted-foreground text-xl mb-5 mt-4">
              {detailsOfProducts?.description}
            </p>
            </div>

            <div className="mt-2 flex text-[17px] font-bold items-center">
              Brand:
              <p className="mx-2 text-muted-foreground">
                {brandInUpperCase[detailsOfProducts?.brand]}
              </p>
            </div>

            <div className="mt-2 flex text-[17px] font-bold items-center">
              Price:
              <p
                className={`mx-2 text-muted-foreground ${
                  detailsOfProducts?.salePrice > 0 ? "line-through" : ""
                }`}
              >
                {detailsOfProducts?.price}
              </p>
              {detailsOfProducts?.salePrice > 0 ? (
                <p className="text-muted-foreground font-bold">
                  ${detailsOfProducts?.salePrice}
                </p>
              ) : null}
            </div>

            <div className="flex items-center mt-2 mb-2 gap-3">
              <div className="flex items-center gap-1">
               <RatingComponent rating={averageReview}/>
               <span className="text-muted-foreground">({averageReview.toFixed(1)})</span>
              </div>
            </div>

            <div className="mt-8 mb-5">
              <Button
                className="w-full"
                onClick={() =>
                  handleAddToCart(
                    detailsOfProducts._id,
                    detailsOfProducts.totalStock
                  )
                }
              >
                Add to Cart
              </Button>
            </div>
            <Separator />
            <div className="max-h-[300px] overflow-auto">
              <h2 className="text-xl font-bold mb-4">Reviews</h2>

              <div className="grid gap-6">
                {reviews && reviews.length > 0 ? (
                  reviews.map((reviewItem) => (
                    <div className="flex gap-4">
                      <Avatar className="w-10 h-10 border-1 border-black">
                        <AvatarFallback>
                          {reviewItem?.username[0].toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="grid gap-2">
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold">{reviewItem?.username}</h3>
                        </div>
                        <div className="flex items-center gap-1">
                          <RatingComponent rating={reviewItem?.reviewValue} />
                        </div>
                        <p className="text-muted-foreground">
                          {reviewItem?.reviewMessage}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <h1>null</h1>
                )}
              </div>
              <div className="flex-col mt-10 gap-2 flex">
                <Label className="mb-5">Write a review </Label>
                <div className="flex">
                  <RatingComponent
                    rating={rating}
                    handleRatingChange={handleRatingChange}
                  />
                </div>
                <input
                  placeholder="write a review"
                  name="reviewMsg"
                  value={reviewMsg}
                  onChange={(event) => setReviewMsg(event.target.value)}
                  className="w-[450px] rounded-lg p-2 m-2 h-[28px]"
                />
                <Button
                  onClick={handleAddReview}
                  disabled={reviewMsg.trim() === ""}
                >
                  Submit Your review
                </Button>
              </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProductDetailsDialog;
