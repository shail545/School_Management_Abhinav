import { useState } from 'react'
import { api } from '../services/api'

export default function Payments(){
  const [amount, setAmount] = useState(500)

  const openRazorpay = (options) => {
    const rzp = new window.Razorpay(options)
    rzp.open()
  }

  const payNow = async () => {
    // 1) ask backend to create order
    const data = await api.post('/api/payments/create-order', { amount })
    // 2) open checkout
    openRazorpay({
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: data.amount,
      currency: data.currency,
      order_id: data.orderId,
      name: 'My School',
      description: 'Fee Payment',
      handler: async function (response) {
        // Optional: send to backend for verification if not using webhooks
        alert('Payment completed: ' + response.razorpay_payment_id)
      },
      prefill: { name: 'Student Name', email: 'parent@example.com', contact: '9000000000' }
    })
  }

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Pay Fees</h1>
      <div className="bg-white p-4 rounded-xl shadow max-w-sm space-y-3">
        <input className="border rounded p-2 w-full" type="number" value={amount} onChange={e=>setAmount(Number(e.target.value))}/>
        <button onClick={payNow} className="bg-green-600 text-white rounded p-2 w-full">Pay Now</button>
      </div>
      <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
    </section>
  )
}
