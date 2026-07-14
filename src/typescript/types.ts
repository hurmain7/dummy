import {ViewStyle} from 'react-native/types';

export type NavigatorParamList = {
  // Auth Routes
  Login: undefined;
  Signup: {
    image: string;
  };
  ForgetPassword: undefined;
  Verify: undefined;

  // Main Routes
  home: undefined;
  Cart: undefined;
  productdetails: {id: string};
  confirmorder: undefined;
  payment: {
    itemsPrice: number;
    shippingCharges: number;
    tax: number;
    totalAmount: number;
  };
  Profile: {
    image?: string;
  };
  UpdateProfile: undefined;
  Camera: {
    newProduct?: boolean;
    updateProduct?: boolean;
    updateProfile?: boolean;
  };
  productimages: {
    image: string;
  };
  newproduct: {
    image?: string;
  };
  ChangePassword: undefined;
  Orders: undefined;
  AdminOrders: undefined;
  AdminPanel: undefined;
  Categories: undefined;
  NewProduct: {image: string};
  UpdateProduct: {id: string};
  ProductImages: {id: string; image: null | string; images: {_id: string; url: string}[]};
};

export type HeaderProps = {
  back?: boolean;
  emptyCart?: boolean;
};

export type HeadingProps = {
  text1?: string;
  text2?: string;
  containerStyle?: ViewStyle;
};

export type imagesProps = {
  url: string;
};

export type ProductProps = {
  _id: string;
  name: string;
  price: number;
  stock: number;
  images?: imagesProps[];
};

export type SearchModalProps = {
  searchQuery: string;
  setActiveSearch: any;
  setSearchQuery: any;
  products: ProductProps[];
};

export type SearchItemProps = {
  price: number;
  name: string;
  imgSrc: string;
  handler: () => void;
};

export type ProductCardProps = {
  stock: number;
  name: string;
  price: number;
  image?: string;
  id: string;
  addToCardHandler?: () => void;
  navigate?: any;
};

export type CartItemProps = {
  name: string;
  amount: number;
  stock: number;
  index: number;
  imgSrc: string;
  id: string;
  decrementHandler?: (
    id: string,
    name: string,
    price: number,
    image: string,
    stock: number,
    quantity: number,
  ) => void;
  incrementhandler?: (
    id: string,
    name: string,
    price: number,
    image: string,
    stock: number,
    quantity: number,
  ) => void;
  navigate?: any;
  quantity: number;
  price?: number;
  image?: string;
};

export type ConfirmOrderItemProps = {
  price: number;
  quantity: number;
  image: string;
  name: string;
};
