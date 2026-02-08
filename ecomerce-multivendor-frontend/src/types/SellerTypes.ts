export interface PickupAddress {
  name: string;
  mobile: string;
  province: string;
  district: string;
  ward: string;
  streetAddress: string;
}

export interface BankDetails {
  accountNumber: string;
  bankName: string;
  accountHolderName: string;
}

export interface BusinessDetails {
  businessName: string;
}

export interface Seller {
  id?: number;
  mobile: string;
  otp: string;
  CCCD?: string;
  MST: string;
  pickupAddress: PickupAddress;
  bankDetails: BankDetails;
  sellerName: string;
  email: string;
  businessDetails: BusinessDetails;
  password: string;
  accountStatus?: string;
}

export interface SellerReport {
  id: number;
  seller: Seller;
  totalEarnings: number;
  totalSales: number;
  totalRefunds: number;
  totalTax: number;
  netEarnings: number;
  totalOrders: number;
  canceledOrders: number;
  totalTransactions: number;
}
