import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Wallet, FileText, CheckCircle } from "lucide-react";
import { getCart, clearCart } from "../api/cart.api";
import { placeOrder } from "../api/orders.api";

const egp = (n) => `EGP ${Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const FIELDS = [
  { name: "fullName", label: "Full Name " },
  { name: "phone", label: "Phone " },
  { name: "country", label: "Country " },
  { name: "city", label: "City " },
  { name: "address", label: "Address ", full: true },
  { name: "postalCode", label: "Postal Code" },
];

function Checkout() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState({});
  const [orderId, setOrderId] = useState("");
  const [form, setForm] = useState({ fullName: "", phone: "", country: "Egypt", city: "", address: "", postalCode: "", customerNote: "" });

//get the cart from the API 
    useEffect(() => {
        getCart()
        .then(({ data }) => setCart(data))
        .catch(() => setCart({ items: [] }))
        .finally(() => setLoading(false));
    }, []);

  const change = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setErrors((p) => ({ ...p, [e.target.name]: "", submit: "" }));
  };

  //send the oeder to the server
  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = {};
    if (!form.fullName.trim()) next.fullName = "Full name is required";
    if (!form.phone.trim()) next.phone = "Phone is required";
    if (!form.country.trim()) next.country = "Country is required";
    if (!form.city.trim()) next.city = "City is required";
    if (!form.address.trim()) next.address = "Address is required";
    setErrors(next);
    if (Object.keys(next).length) return;

    setSending(true);
    try {
      const { data } = await placeOrder({
        shippingAddress: {
          fullName: form.fullName,
          phone: form.phone,
          country: form.country,
          city: form.city,
          address: form.address,
          postalCode: form.postalCode,
        },
        paymentMethod: "cash",
        customerNote: form.customerNote,
      });

      // the api sends the order inside data, so we check both shapes.
      const order = data?.data || data?.order || data;
      const id = order?._id || order?.id;
      if (!id) throw new Error("Order response was invalid");
      try { await clearCart(); } catch {}
      setOrderId(id);
    } catch (err) {
      setErrors({ submit: err.response?.data?.message || "Failed to place order" });
    } finally {
      setSending(false);
    }
  };

  const items = cart?.items || [];
  const subtotal = Number(cart?.subtotal ?? 0);
  const discount = Number(cart?.discountAmount ?? 0);
  const after = Math.max(0, subtotal - discount);
  const shipping = after >= 1000 || after === 0 ? 0 : 50;
  const tax = Math.round(after * 0.14);
  const total = after + shipping + tax;

  const input = (name) =>
    `w-full px-4 py-2.5 text-sm border rounded-lg bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
      errors[name] ? "border-red-400" : "border-slate-200"
    }`;

  if (loading) return <p className="py-20 text-center text-slate-500">Loading...</p>;

  if (orderId) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h1 className="text-2xl font-bold text-slate-800 mb-3">Order Placed Successfully!</h1>
        <p className="text-slate-500 mb-2">Thank you for your purchase. Your order has been confirmed.</p>
        <p className="text-sm text-slate-400 mb-8">Order ID: <span className="font-mono text-indigo-600">{orderId.slice(-8).toUpperCase()}</span></p>
        <Link to="/shop" className="inline-block rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-700">Continue Shopping</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-800 mb-3">Your cart is empty</h1>
        <p className="text-slate-500 mb-6">Looks like you haven't added anything to your cart yet. Start shopping and find something you love!</p>
        <Link to="/shop" className="inline-block rounded-lg bg-indigo-600 px-6 py-2 font-medium text-white hover:bg-indigo-700">Start Shopping</Link>
      </div>
    );
  }
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-800 mb-8">Checkout</h1>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-indigo-600" /> Shipping Address
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FIELDS.map((f) => (
                <div key={f.name} className={f.full ? "sm:col-span-2" : ""}>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">{f.label}</label>
                  <input name={f.name} value={form[f.name]} onChange={change} className={input(f.name)} />
                  {errors[f.name] && <p className="text-xs text-red-500 mt-1">{errors[f.name]}</p>}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <Wallet className="w-5 h-5 text-indigo-600" /> Payment Method
            </h3>
            <div className="p-4 border-2 border-indigo-500 rounded-lg bg-indigo-50 flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                <Wallet className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <p className="font-medium text-slate-800">Cash on Delivery</p>
                <p className="text-xs text-slate-500">Pay when you receive your order</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-indigo-600" /> Order Notes (Optional)
            </h3>
            <textarea name="customerNote" value={form.customerNote} onChange={change} rows={3}
              placeholder="Any special instructions for your order..."
              className="w-full px-4 py-2.5 text-sm border border-slate-200 rounded-lg bg-white text-slate-700 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 h-fit sticky top-20">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Order Summary</h3>
          <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">

            {/* item name, image and price (with fallback to the product data) */}
            {items.map((it, i) => {
              const name = it.name || it.product?.name || "Product";
              const image = it.image || it.product?.imageCover || it.product?.images?.[0] || "https://placehold.co/60x60/e2e8f0/94a3b8?text=Item";
              const price = Number(it.price ?? it.product?.price ?? 0);
              return (
                <div key={it.product?._id || it._id || i} className="flex items-center gap-3 text-sm">
                  <img src={image} alt={name} className="w-10 h-10 rounded object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-slate-700">{name}</p>
                    <p className="text-slate-400">x{it.quantity}</p>
                  </div>
                  <span className="font-medium text-slate-700">{egp(price * it.quantity)}</span>
                </div>
              );
            })}
          </div>
          <div className="border-t border-slate-200 pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-slate-600"><span>Subtotal</span><span>{egp(subtotal)}</span></div>
            {discount > 0 && (
              <div className="flex justify-between text-green-600"><span>Discount</span><span>-{egp(discount)}</span></div>
            )}
            <div className="flex justify-between text-slate-600">
              <span>Shipping</span>
              <span className={shipping === 0 ? "text-green-600" : ""}>{shipping === 0 ? "Free" : egp(shipping)}</span>
            </div>
            <div className="flex justify-between text-slate-600"><span>Tax (14%)</span><span>{egp(tax)}</span></div>
            <div className="border-t border-slate-200 pt-2 flex justify-between font-bold text-slate-800">
              <span>Total</span>
              <span className="text-indigo-600">{egp(total)}</span>
            </div>
          </div>
          {errors.submit && <p className="text-xs text-red-500 mt-3">{errors.submit}</p>}
          <button type="submit" disabled={sending}
            className="w-full mt-6 rounded-lg bg-indigo-600 py-3 font-medium text-white hover:bg-indigo-700 disabled:opacity-50">
            {sending ? "Placing order..." : "Place Order"}
          </button>
        </div>
      </form>
    </div>
  );
}
export default Checkout;