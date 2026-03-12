export type CartItemInput = {
  productId: string;
  quantity: number;
  size?: string;
  color?: string;
};

export type CheckoutPayload = {
  email: string;
  firstName: string;
  lastName: string;
  shippingAddress: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  billingAddress: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  shippingMethod: string;
  paymentProvider: "STRIPE" | "PAYPAL" | "CARD";
  cartItems: CartItemInput[];
  couponCode?: string;
};

export type SessionUser = {
  id: string;
  email: string;
  role: "ADMIN" | "CUSTOMER";
  firstName: string;
  lastName: string;
};
