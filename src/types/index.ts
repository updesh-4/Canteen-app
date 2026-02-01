export interface Snack {
  id: string;
  name: string;
  price: number;
  ordersCount: number;
}

export interface Student {
  id: string;
  name: string;
  referralCode: string;
  totalSpent: number;
}

export interface Order {
  id: string;
  studentId: string;
  snackId: string;
  snackName: string;
  quantity: number;
  payableAmount: number;
  timestamp: string;
}

export interface CreateStudentData {
  name: string;
}

export interface CreateSnackData {
  name: string;
  price: number;
}

export interface CreateOrderData {
  studentId: string;
  snackId: string;
  snackName: string;
  quantity: number;
  payableAmount: number;
}
