import CommonForm from "@/components/common/form";
import { formConfig } from "@/config";
import { registerUser } from "@/Store/auth-slice";
import { AlertTriangle } from "lucide-react";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
const initialState = {
  username: "",
  email: "",
  password: "",
};

const Register = () => {
  const [formData, setTheFormData] = useState(initialState);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function onSubmit(event) {
    event.preventDefault();
    dispatch(registerUser(formData)).then((data) => {
      if (data?.payload?.success) {
        toast.message("", {
          description: data?.payload?.message,
        });
        navigate("/auth/login");
      } else {
        toast.error("", {
          description: "User already exits with the same email. Please try again.",
          icon: <AlertTriangle className="text-red-500" />,
        });
      }
    });
  }

  return (
    <div className="mx-auto w-full max-w-md space-y-6">
      <div className="text-center">
        <h1 className="text3xl font-bold tracking-tight text-foreground">
          Create new account
        </h1>
        <p className="mt-2 text-pink-500">
          Already have an account
          <Link
            className="font-medium text-blue-500 hover:underline ml-2 "
            to="/auth/login"
          >
            {" "}
            Login{" "}
          </Link>
        </p>
      </div>
      <CommonForm
        formControls={formConfig}
        buttonText={"Sign Up"}
        formData={formData}
        setTheFormData={setTheFormData}
        onSubmit={onSubmit}
      ></CommonForm>
    </div>
  );
};

export default Register;
