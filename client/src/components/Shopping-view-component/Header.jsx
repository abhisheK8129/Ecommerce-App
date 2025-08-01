import {
  CircleUserRound,
  House,
  LogOut,
  Menu,
  ShoppingCart,
} from "lucide-react";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { Button } from "../ui/button";
import { useDispatch, useSelector } from "react-redux";
import { shoppingViewHeaderMenu } from "@/config";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { logoutUser, resetTokenAndCredentials } from "@/Store/auth-slice";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import CartWrapper from "./Cart-Wrapper";
import { toFetchTheItemsFromCart } from "@/Store/shopping/Cart-slice";
import { Label } from "../ui/label";

const MenuItems = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  function handleNavigationOfTheCategory(getCurrentMenuItem) {
    sessionStorage.removeItem("filters");
    const currentFilter =
      getCurrentMenuItem.id !== "home" &&
      getCurrentMenuItem.id !== "allProducts" &&
      getCurrentMenuItem.id !== "search"
        ? {
            category: [getCurrentMenuItem.id],
          }
        : null;
    sessionStorage.setItem("filters", JSON.stringify(currentFilter));

    // to change the category
    location.pathname.includes("listing") && currentFilter !== null
      ? setSearchParams(
          new URLSearchParams(`?category=${getCurrentMenuItem.id}`)
        )
      : navigate(getCurrentMenuItem.path);
  }

  return (
    <nav className="flex flex-col mb-3 lg:mb-0 lg:items-center gap-5 lg:flex-row">
      {shoppingViewHeaderMenu.map((menuItem) => (
        <Label
          key={menuItem.id}
          className="text-sm font-bold text-black cursor-pointer"
          to={menuItem.path}
          onClick={() => handleNavigationOfTheCategory(menuItem)}
        >
          {menuItem.label}
        </Label>
      ))}
    </nav>
  );
};

const RightSideOfTheHeader = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const { cartList } = useSelector((state) => state.shopCart);
  const dispatch = useDispatch();
  const [openCartSheet, setOpenCartSheet] = useState(false);

  function toHandleShoppingLogout() {
    // dispatch(logoutUser()).then((data) => {
    //   if (data?.payload?.success) {
    //     toast("Logout Successfully");
    //   }
    // });
    dispatch(resetTokenAndCredentials())
    sessionStorage.clear()
    navigate("/auth/login")
  }

  useEffect(() => {
    dispatch(toFetchTheItemsFromCart(user?.id));
  }, [dispatch]);

  console.log(cartList, "cartItems");

  return (
    <div className="flex lg:items-center lg:flex-row flex-col">
      <Sheet open={openCartSheet} onOpenChange={() => setOpenCartSheet(false)}>
        <Button
          onClick={() => setOpenCartSheet(true)}
          variant="outline"
          size="icon"
          className="relative"
        >
          <ShoppingCart className="h-6 w-6" />
          <span className="absolute top-[-3px] right-[4px] text-[13px] font-bold">
            {cartList?.items?.length || 0}
          </span>
          <span className="sr-only">User Cart</span>
        </Button>
        <CartWrapper
          setOpenCartSheet={setOpenCartSheet}
          cartItems={
            cartList && cartList.items && cartList.items.length > 0
              ? cartList.items
              : null
          }
        />
      </Sheet>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Avatar className="bg-black mx-1 size-9 my-2 sm:hidden lg:block ">
            <AvatarFallback className="bg-black text-white font-extrabold cursor-pointer">
              {user?.username[0].toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-50" side="left">
          <DropdownMenuLabel>Logged as {user.username}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => navigate("/shopping/account")}>
            <CircleUserRound className="mr-2 w-4 h-4" />
            Account
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => toHandleShoppingLogout()}>
            <LogOut className="mr-2 w-4 h-4" />
            logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

const ShoppingHeader = () => {
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <header className="sticky top-0  z-40 w-full border-b bg-background">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        <Link className="flex items-center gap-2" to="/shopping/home">
          <House className="h-6 w-6" />
          <span className="font-bold">Ecommerce Website</span>
        </Link>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden">
              <Menu />
              <span className="sr-only">Toggle header menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-full max-w-xs px-3 py-5 ">
            <MenuItems />
            <RightSideOfTheHeader></RightSideOfTheHeader>
          </SheetContent>
        </Sheet>
        <div className="hidden lg:block">
          <MenuItems />
        </div>
        <div className="hidden lg:block">
          <RightSideOfTheHeader></RightSideOfTheHeader>
        </div>
      </div>
    </header>
  );
};

export default ShoppingHeader;
