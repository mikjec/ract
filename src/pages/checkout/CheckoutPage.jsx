import React, { use } from 'react'
import './CheckoutPage.css'
import { Header } from '../../components/Header.jsx'
import { PaymentSummary } from './PaymentSummary.jsx'
import { useEffect, useState } from 'react'
import { OrderSummary } from './OrderSummary.jsx'
import axios from 'axios'

export function CheckoutPage({ cart, loadCart }) {
	const [deliveryOptions, setDeliveryOptions] = useState([])
	const [paymentSummary, setPaymentSummary] = useState('')

	useEffect(() => {
		const fetchCheckoutData = async () => {
			try {
				const deliveryResponse = await axios.get('/api/delivery-options')
				setDeliveryOptions(deliveryResponse.data)
			} catch (e) {
				console.error(e.message)
			}
		}

		fetchCheckoutData()
	}, [])

	useEffect(() => {
		const fetchPaymentSummary = async () => {
			try {
				const paymentResponse = await axios.get('/api/payment-summary')
				setPaymentSummary(paymentResponse.data)
			} catch (e) {
				console.error(e.message)
			}
		}

		fetchPaymentSummary()
	}, [cart])

	return (
		<>
			<Header cart={cart} />

			<div className='checkout-page'>
				<div className='page-title'>Review your order</div>

				<div className='checkout-grid'>
					<OrderSummary
						cart={cart}
						deliveryOptions={deliveryOptions}
						loadCart={loadCart}
					/>

					<PaymentSummary paymentSummary={paymentSummary} />
				</div>
			</div>
		</>
	)
}
