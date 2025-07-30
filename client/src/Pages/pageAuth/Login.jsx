import { loginConfig } from "@/config";
import { useState } from "react";
import React from "react";
import { Link } from "react-router-dom";
import CommonForm from "@/components/common/form";
import { useDispatch } from "react-redux";
import { loginUser } from "@/Store/auth-slice";
import { toast } from "sonner";


const Login = () => {
  const initialState = {
    email: "",
    password: "",
  };

  const [formData, setTheFormData] = useState(initialState);
  const dispatch =  useDispatch()

  function onSubmit(event) {
    event.preventDefault()
    dispatch(loginUser(formData)).then((data)=>{
      console.log(data)
      if(data?.payload?.success){
        toast.message('',{
          description: data?.payload?.message
        })
      }else{
        toast.error('',{
          description: data?.payload?.message
        })
      }
      
    })


  }
  return (
    <div className="mx-auto w-full max-w-md space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Sign in for your account
        </h1>
        <p className="mt-2 text-pink-500">
          Don't have an account
          <Link
            className="font-medium text-blue-500 hover:underline ml-2 underline-offset-4"
            to="/auth/register"
          >
            Create the new account
          </Link>
        </p>
      </div>
      <CommonForm
        formControls={loginConfig}
        buttonText={"Sign In"}
        formData={formData}
        setTheFormData={setTheFormData}
        onSubmit={onSubmit}
      ></CommonForm>
    </div>
  );
};

export default Login;
