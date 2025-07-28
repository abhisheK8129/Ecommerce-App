import ProductImageUplaod from "@/components/Admin-view-component/image-upload";
import { Button } from "@/components/ui/button";
import { addFeatureImages, getFeatureImages } from "@/Store/common-slice";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const AdminDashboard = () => {
  const [imageFile, setImageFile] = useState(null);
  const [imageLoadingState, setImageLoadingState] = useState(false);
  const [imageUploadedUrl, setImageUploadedUrl] = useState("");
  const dispatch = useDispatch();
  const { featureImageList } = useSelector((state) => state.featureSlice);

  console.log(imageUploadedUrl, "imageUploadedUrl");

  function uploadFeatureImage() {
    dispatch(addFeatureImages(imageUploadedUrl)).then((data) => {
      console.log(data);
      if (data?.payload?.success) {
        dispatch(getFeatureImages());

        setImageFile(null);
        setImageUploadedUrl("");
      }
    });
  }

  useEffect(() => {
    dispatch(getFeatureImages());
  }, [dispatch]);

  console.log(featureImageList, "featureImageList");

  return (
    <div>
      <ProductImageUplaod
        imageLoadingState={imageLoadingState}
        setImageLoadingState={setImageLoadingState}
        imageFile={imageFile}
        setImageFile={setImageFile}
        imageUploadedUrl={imageUploadedUrl}
        setImageUploadedUrl={setImageUploadedUrl}
        // inTheEditMode={currentProductId !== null}
      />
      <div className="text-center mt-5">
        <Button onClick={uploadFeatureImage}>Upload Image</Button>

        <div className="flex flex-col gap-4 mt-5">
          {featureImageList && featureImageList.length > 0
            ? featureImageList.map((featureItem) => (
                <div className="relative">
                  <img
                    src={featureItem.image}
                    className="w-full h-[300px] object-cover rounded-t-lg"
                  />
                </div>
              ))
            : null}
        </div>
      </div>
    </div>
  );
};
export default AdminDashboard;
