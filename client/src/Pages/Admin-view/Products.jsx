import { Fragment, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import CommonForm from "@/components/common/form";
import { addProductFormElements } from "@/config";
import ProductImageUplaod from "@/components/Admin-view-component/image-upload";
import { useDispatch, useSelector } from "react-redux";
import {
  AddTheNewProduct,
  deleteTheProduct,
  editTheProduct,
  getTheProducts,
} from "@/Store/admin/Products-slice";
import { toast } from "sonner";
import ProductTileAdminPage from "@/components/Admin-view-component/product-tile";

const initialState = {
  image: null,
  title: "",
  description: "",
  category: "",
  brand: "",
  price: "",
  salePrice: "",
  totalStock: "",
};
function AdminProducts() {
  const [openCreateProductsDialog, setOpenCreateProductsDialog] =
    useState(false);
  const [formData, setTheFormData] = useState(initialState);
  const [imageFile, setImageFile] = useState(null);
  const [imageUploadedUrl, setImageUploadedUrl] = useState("");
  const [currentProductId, setCurrentProductId] = useState(null);
  const [imageLoadingState, setImageLoadingState] = useState(false);
  const dispatch = useDispatch();
  const { adminProductlist } = useSelector((state) => state.adminProducts);
  const requiredFields = [
    "title",
    "description",
    "category",
    "brand",
    "price",
    "totalStock",
  ];

  function onSubmit(event) {
    event.preventDefault();

    currentProductId !== null
      ? dispatch(
          editTheProduct({
            id: currentProductId,
            formData,
          })
        ).then((data) => {
          console.log(data, "data");
          if (data?.payload.success) {
            setOpenCreateProductsDialog(false);
            setTheFormData(initialState);
            setCurrentProductId(null);
            dispatch(getTheProducts());
          }
        })
      : dispatch(
          AddTheNewProduct({
            ...formData,
            image: imageUploadedUrl,
          })
        ).then((data) => {
          console.log(data);
          if (data?.payload?.success) {
            dispatch(getTheProducts());
            setOpenCreateProductsDialog(false);
            setImageFile(null);
            setTheFormData(initialState);
            toast("Product added successfully");
          }
        });
  }

  useEffect(() => {
    dispatch(getTheProducts());
  }, [dispatch]);

  console.log(adminProductlist, "listOfProducts");
  console.log(imageUploadedUrl, "imageUploadedUrl");

  const isTheFormValid = () => {
    return requiredFields
      .map((key) => formData[key] !== "")
      .every((item) => item);
  };

  function deleteTheAdminProduct(cProductId) {
    dispatch(deleteTheProduct(cProductId)).then((data) => {
      if (data?.payload?.success) {
        dispatch(getTheProducts());
      }
    });
  }

  
  return (
    <Fragment>
      <div className="w-full flex justify-center mb-4">
        <Button onClick={() => setOpenCreateProductsDialog(true)}>
          Add new Product
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
        {adminProductlist && adminProductlist.length > 0
          ? adminProductlist.map((productList) => (
              <ProductTileAdminPage
                setCurrentProductId={setCurrentProductId}
                setOpenCreateProductsDialog={setOpenCreateProductsDialog}
                setTheFormData={setTheFormData}
                product={productList}
                deleteProduct={deleteTheAdminProduct}
              ></ProductTileAdminPage>
            ))
          : null}
      </div>
      <Sheet
        open={openCreateProductsDialog}
        onOpenChange={() => {
          setOpenCreateProductsDialog(false);
          setTheFormData(initialState);
          setCurrentProductId(null);
        }}
      >
        <SheetContent side="right" className="overflow-auto">
          <SheetHeader>
            <SheetTitle className="justify-center flex">
              {currentProductId !== null
                ? "Edit the Product"
                : "Add new Product"}
            </SheetTitle>
          </SheetHeader>
          <ProductImageUplaod
            imageLoadingState={imageLoadingState}
            setImageLoadingState={setImageLoadingState}
            imageFile={imageFile}
            setImageFile={setImageFile}
            imageUploadedUrl={imageUploadedUrl}
            setImageUploadedUrl={setImageUploadedUrl}
            inTheEditMode={currentProductId !== null}
          />
          <div className="py-6">
            <CommonForm
              formControls={addProductFormElements}
              formData={formData}
              setTheFormData={setTheFormData}
              buttonText={currentProductId !== null ? "Edit" : "Add"}
              onSubmit={onSubmit}
              btnIsDisabled={!isTheFormValid()}
            ></CommonForm>
          </div>
        </SheetContent>
      </Sheet>
    </Fragment>
  );
}

export default AdminProducts;
