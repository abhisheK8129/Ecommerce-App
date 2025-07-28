export const formConfig = [
  {
    name: "username",
    label: "User Name",
    placeholder: "Enter your username",
    componentType: "input",
    type: "text",
  },
  {
    name: "email",
    label: "Email",
    placeholder: "Enter your email",
    componentType: "input",
    type: "email",
  },
  {
    name: "password",
    label: "Password",
    placeholder: "Enter your password",
    componentType: "input",
    type: "password",
  },
];

export const loginConfig = [
  {
    name: "email",
    label: "Email",
    placeholder: "Enter your email",
    componentType: "input",
    type: "email",
  },
  {
    name: "password",
    label: "Password",
    placeholder: "Enter your password",
    componentType: "input",
    type: "password",
  },
];

export const addProductFormElements = [
  {
    label: "Title",
    name: "title",
    componentType: "input",
    type: "text",
    placeholder: "Enter product title",
  },
  {
    label: "Description",
    name: "description",
    componentType: "textarea",
    placeholder: "Enter product description",
  },
  {
    label: "Category",
    name: "category",
    componentType: "select",
    options: [
      { id: "men", label: "Men" },
      { id: "women", label: "Women" },
      { id: "kids", label: "Kids" },
      { id: "accessories", label: "Accessories" },
      { id: "footwear", label: "Footwear" },
      { id: "electronics", label: "Electronics" },
    ],
  },
  {
    label: "Brand",
    name: "brand",
    componentType: "select",
    options: [
      { id: "nike", label: "Nike" },
      { id: "adidas", label: "Adidas" },
      { id: "puma", label: "Puma" },
      { id: "levi", label: "Levi's" },
      { id: "zara", label: "Zara" },
      { id: "h&m", label: "H&M" },
      { id: "jbl", label: "JBL" },
      { id: "hp", label: "HP" },
    ],
  },
  {
    label: "Price",
    name: "price",
    componentType: "input",
    type: "number",
    placeholder: "Enter product price",
  },
  {
    label: "Sale Price",
    name: "salePrice",
    componentType: "input",
    type: "number",
    placeholder: "Enter sale price (optional)",
  },
  {
    label: "Total Stock",
    name: "totalStock",
    componentType: "input",
    type: "number",
    placeholder: "Enter total stock",
  },
];

// Shopping View Header Menu Items

export const shoppingViewHeaderMenu = [
  {
    id: "home",
    label: "Home",
    path: "/shopping/home",
  },
  {
    id: "men",
    label: "Men",
    path: "/shopping/listing",
  },
  {
    id: "women",
    label: "Women",
    path: "/shopping/listing",
  },
  {
    id: "kids",
    label: "Kids",
    path: "/shopping/listing",
  },
  {
    id: "accessories",
    label: "Accessories",
    path: "/shopping/listing",
  },
  {
    id: "footwear",
    label: "Footwear",
    path: "/shopping/listing",
  },
  {
    id: "electronics",
    label: "Electronics",
    path: "/shopping/listing",
  },
  {
    id: "allProducts",
    label: "All Products",
    path: "/shopping/listing",
  },
  {
    id: "search",
    label: "Search",
    path: "/shopping/search",
  },
];

// to get the categoryInUpperCase
export const categoryInUpperCase = {
  men: "Men",
  women: "Women",
  kids: "Kids",
  accessories: "Accessories",
  footwear: "Footwear",
  electroncis: "Electronics",
};

// to get the brandInUpperCase
export const brandInUpperCase = {
  nike: "Nike",
  adidas: "Adidas",
  puma: "Puma",
  levi: "Levi",
  zara: "Zara",
  "h&m": "H&M",
  jbl: "JBL",
  hp: "HP",
};

//filtering options
export const FilterOptions = {
  category: [
    { id: "men", label: "Men" },
    { id: "women", label: "Women" },
    { id: "kids", label: "Kids" },
    { id: "accessories", label: "Accessories" },
    { id: "footwear", label: "Footwear" },
    { id: "electronics", label: "Electronics" },
  ],
  brand: [
    { id: "nike", label: "Nike" },
    { id: "adidas", label: "Adidas" },
    { id: "puma", label: "Puma" },
    { id: "levi", label: "Levi's" },
    { id: "zara", label: "Zara" },
    { id: "h&m", label: "H&M" },
    { id: "jbl", label: "JBL" },
    { id: "hp", label: "HP" },
  ],
  price: [
    { id: "1$to100$", label: "1-100$" },
    { id: "100$to200$",  label:"100-200$" },
    { id: "200$to300$",  label:"200-300$" },
    { id: "300$to400$", label:"300-400$"},
    { id: "400$to1000$", label:"400-1000$" },
  ],
};

// const sorting options
export const sorting = [
  { id: "price-lowToHigh", label: "Price: Low to High" },
  { id: "price-highToLow", label: "Price: High to Low" },
  { id: "title-a-z", label: "Title: A to Z" },
  { id: "title-z-a", label: "Title: Z to A" },
];


export const addressFormDetails = [
  {
    label: 'Address',
    name: 'address',
    componentType: 'input',
    type: 'text',
    placeholder:'Enter your address'
  },
  {
    label: 'City',
    name: 'city',
    componentType: 'input',
    type: 'text',
    placeholder:'Enter your city'
  },
  {
    label: 'Pincode',
    name: 'pincode',
    componentType: 'input',
    type: 'text',
    placeholder:'Enter your pincode'
  },
  {
    label: 'Phone No',
    name: 'phoneNo',
    componentType: 'input',
    type: 'text',
    placeholder:'Enter your Phone No'
  },
  {
    label: 'Country',
    name: 'country',
    componentType: 'input',
    type: 'text',
    placeholder:'Enter your country'
  },
  {
    label: 'Landmark',
    name: 'landmark',
    componentType: 'input',
    type: 'text',
    placeholder:'Enter your landmark'
  },
]