import { Outlet } from "react-router-dom"
import ShoppingHeader from "./Header"

const ShoppingPageLayout = () =>{
    return(
        <div className="flex w-full min-h-screen">
                <div className="flex-1 flex-col">
                    <ShoppingHeader></ShoppingHeader>
                <main className="flex flex-1 bg-muted/40"></main>
                <Outlet></Outlet>
                </div>
        </div>
        
    )

}

export default ShoppingPageLayout