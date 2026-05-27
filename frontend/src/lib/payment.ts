interface CheckoutInput {
  key: string;
  amount: number;
  currency: string;
  orderId: string;
  name: string;
  description: string;
  customerName?: string;
  customerContact?: string;
}

export const loadRazorpayScript = async () => true;

export const openRazorpayCheckout = async (input: CheckoutInput) => ({
  razorpay_order_id: input.orderId,
  razorpay_payment_id: `pay_${Date.now()}`,
  razorpay_signature: "local_signature",
});
