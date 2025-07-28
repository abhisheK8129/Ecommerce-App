import React from "react";
import accImg from "../../assets/Account/Account-img.jpeg";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import CustomerAddress from "@/components/Shopping-view-component/Address";
import ShoppingOrders from "@/components/Shopping-view-component/Orders";

const ShoppingAccount = () => {
  return (
    <div className="flex flex-col">
      <div className="relative h-[200px] w-full overflow-hidden">
        <img
          src={accImg}
          className="w-full h-full object-cover object-center"
        />
      </div>
      <div className="container mx-auto grid grid-cols-1 gap-8 py-8">
        <div className="flex flex-col rounded-lg bg-background border p-6 shadow-sm">
        <Tabs defaultValue="orders">
          <TabsList>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="address">Address</TabsTrigger>
          </TabsList>
          <TabsContent value="orders">
           <ShoppingOrders/>
          </TabsContent>
          <TabsContent value="address">
            <CustomerAddress/>
          </TabsContent>
        </Tabs>
        </div>
      </div>
    </div>
  );
};

export default ShoppingAccount;
