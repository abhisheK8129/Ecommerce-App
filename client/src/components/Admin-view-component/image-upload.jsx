import React, { useEffect, useRef } from "react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { FileIcon, UploadCloudIcon, XIcon } from "lucide-react";
import { Button } from "../ui/button";
import axios from "axios";
import { Skeleton } from "../ui/skeleton";

const ProductImageUplaod = ({
  imageFile,
  setImageFile,
  imageUploadedUrl,
  setImageUploadedUrl,
  imageLoadingState,
  setImageLoadingState,
  inTheEditMode,
}) => {
  function toHandleImageFileChange(event) {
    console.log(event.target.files);
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setImageFile(selectedFile);
    }
  }

  const inputRef = useRef(null);
  function toHandleDragOver(event) {
    event.preventDefault();
  }
  function toHandleDrop(event) {
    event.preventDefault();
    const droppedFile = event.dataTransfer.files?.[0];
    if (droppedFile) {
      setImageFile(droppedFile);
    }
  }

  function toHandleRemoveImage() {
    setImageFile(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  async function uploadImageToCloudinary() {
    setImageLoadingState(true);
    const data = new FormData();
    data.append("my_file", imageFile);
    const response = await axios.post(
      `${import.meta.env.VITE_API_URL}/api/admin/products/upload-image`,
      data
    );
    console.log(response, "response");
    if (response?.data?.success) {
      console.log(setImageUploadedUrl);
      setImageUploadedUrl(response.data.result.url);
      setImageLoadingState(false);
    }
  }

  useEffect(() => {
    if (imageFile !== null) {
      uploadImageToCloudinary();
    }
  }, [imageFile]);
  return (
    <div className={`max-w-md mx-auto`}>
      <label
        className={`text-lg mb-3  ${
          inTheEditMode ? "hidden" : ""
        } block text-center font-semibold`}
      >
        Upload Image
      </label>
      <div
        className={`bg-gray-200 ${
          inTheEditMode ? "hidden" : ""
        } border-2 p-4 border-dashed rounded-lg`}
        onDragOver={toHandleDragOver}
        onDrop={toHandleDrop}
      >
        <Input
          type="file"
          id="image-upload"
          ref={inputRef}
          className="hidden"
          onChange={toHandleImageFileChange}
          disabled={inTheEditMode}
        />
        {!imageFile ? (
          <Label
            htmlFor="image-upload"
            className={`flex flex-col items-center justify-center h-30 cursor-pointer`}
          >
            <UploadCloudIcon className="w-10 h-10 text-muted-foreground mb-2" />
            <span>Drag & Drop Or Click to upload the image</span>
          </Label>
        ) : imageLoadingState ? (
          <div className="flex items-center space-x-4">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-[250px]" />
              <Skeleton className="h-4 w-[200px]" />
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <FileIcon className="w-8 text-blue-600 mr-2 h-8" />
            </div>
            <p className="text-sm font-medium">{imageFile.name}</p>
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground"
              onClick={toHandleRemoveImage}
            >
              <XIcon className="w-3 h-3" />
              <span className="sr-only">Remove File</span>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductImageUplaod;
