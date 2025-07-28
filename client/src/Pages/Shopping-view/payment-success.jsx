import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import React from "react";
import { useNavigate } from "react-router-dom";

const PaymentSuccessPage = () => {
  const navigate = useNavigate();

  return (
    <Card className="p-10 text-center">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-green-500">Payment is Successful!</CardTitle>
      </CardHeader>
      <div className="text-center">
        <Button
          onClick={() => navigate("/shopping/account")}
          className="mt-2 w-[250px] text-center"
        >
          View Orders
        </Button>
      </div>
    </Card>
  );
};

export default PaymentSuccessPage;
