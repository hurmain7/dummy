import {number} from 'yup';

export interface OrderItem {
  name: string;
  price: number;
  quantity: number;
  image: string;
  product: string;
}

export interface shippingInfo {
  address: string;
  city: string;
  country: string;
  pinCode: number;
}
export interface paymentInfo {
  id: string;
  status: string;
}
export interface LoginParams {
  email: string;
  password: string;
}
export interface SignupUserParams {
  name: string;
  email: string;
  password: string;
  address: string;
  city: string;
  country: string;
  pincode: string;
}

export interface UpdatePasswordParams {
  oldPassword: string;
  newPassword: string;
}

export interface UpdateProfileParams {
  name: string;
  email: string;
  password: string;
  address: string;
  city: string;
  country: string;
  pincode: string;
}

export interface OrderItemParams {
  shippingInfo: shippingInfo;
  orderItems: OrderItem[];
  paymentMethod: 'COD' | 'ONLINE';
  paymentInfo?: paymentInfo;
  itemsPrice: number;
  taxPrice: number;
  shippingCharges: number;
  totalAmount: number;
}

export interface PayOrderParams {
  totalAmount: number;
}

export interface UpdateProductParams {
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
}

export interface LoginUserResponse {
  user: {};
}

export interface LogoutUserResponse {
  message: string;
}

export interface SignupUserResponse {
  message: string;
}

export interface PicUpdateResponse {
  message: string;
}

export interface PasswordUpdateResponse {
  message: string;
}

export interface ProfileUpdateResponse {
  message: string;
}

export interface ProductImage {
  public_id: string;
  url: string;
}

export interface ImageFile {
  uri: string;
  type: string;
  name: string;
}

export interface Product {
  name: string;
  description: string;
  price: number;
  stock: number;
  images?: ProductImage[];
  image?: ImageFile;
  category?: Category;
  categoryID?: string;
  createdAt?: Date;
}

export interface Category {
  type: string;
}

export interface Order {
  _id: string;
  totalAmount: number;
  orderStatus: 'Preparing' | 'Shipped' | 'Delivered';
  paymentMethod: 'COD' | 'ONLINE';
  createdAt: Date;
  shippingInfo: shippingInfo;
}

export interface AllProductsResponse {
  products: Product[];
}

export interface AdminProductsResponse {
  products: Product[];
  outOfStock: number;
  inStock: number;
}

export interface ProductDetailsResponse {
  product: Product;
}

export interface AllCategoryResponse {
  categories: Category[];
}

export interface PayOrderResponse {
  client_secret: string;
}

export interface OrdersResponse {
  orders: Order[];
}

export interface ProcessOrderResponse {
  message: string;
}

export interface AddCategoryResponse {
  message: string;
}

export interface DeleteCategoryResponse {
  message: string;
}
export interface CreateProductResponse {
  message: string;
}
export type GetLoginResult = {kind: 'ok'; data: LoginResponse};
export type GetLoginUserResult = {kind: 'ok'; data: LoginUserResponse};
export type GetLogoutUserResult = {kind: 'ok'; data: LogoutUserResponse};
export type GetSignupUserResult = {kind: 'ok'; data: SignupUserResponse};
export type GetPicUpdateResult = {kind: 'ok'; data: PicUpdateResponse};
export type GetPasswordUpdateResult = {kind: 'ok'; data: PasswordUpdateResponse};
export type GetProfileUpdateResult = {kind: 'ok'; data: ProfileUpdateResponse};
export type GetAllProductsResponse = {kind: 'ok'; data: AllProductsResponse};
export type GetAdminProductsResponse = {kind: 'ok'; data: AdminProductsResponse};
export type GetProductDetailsResponse = {kind: 'ok'; data: ProductDetailsResponse};
export type GetAllCategoryResponse = {kind: 'ok'; data: AllCategoryResponse};
export type GetPayOrderResponse = {kind: 'ok'; data: PayOrderResponse};
export type GetOrdersResponse = {kind: 'ok'; data: OrdersResponse};
export type GetProcessOrderResponse = {kind: 'ok'; data: ProcessOrderResponse};
export type GetAddCategoryResponse = {kind: 'ok'; data: AddCategoryResponse};
export type GetDeleteCategoryResponse = {kind: 'ok'; data: DeleteCategoryResponse};
export type GetCreateProductResponse = {kind: 'ok'; data: CreateProductResponse};
