import React from 'react'
import './CheckoutPage.css'
import { Header } from '../../components/Header.jsx'
import { PaymentSummary } from './PaymentSummary.jsx'
import { useEffect, useState } from 'react'
import { OrderSummary } from './OrderSummary.jsx'
import axios from 'axios'

export function CheckoutPage({ cart }) {
	const [deliveryOptions, setDeliveryOptions] = useState([])
	const [paymentSummary, setPaymentSummary] = useState('')

	useEffect(() => {
		const fetchCheckoutData = async () => {
			try {
				const [deliveryResponse, paymentResponse] = await Promise.all([
					axios.get('/api/delivery-options'),
					axios.get('/api/payment-summary'),
				])
				setDeliveryOptions(deliveryResponse.data)
				setPaymentSummary(paymentResponse.data)
			} catch (e) {
				console.error(e.message)
			}
		}

		fetchCheckoutData()
	}, [])

	return (
		<>
			<Header cart={cart} />

			<div className='checkout-page'>
				<div className='page-title'>Review your order</div>

				<div className='checkout-grid'>
					<OrderSummary
						cart={cart}
						deliveryOptions={deliveryOptions}
					/>

					<PaymentSummary paymentSummary={paymentSummary} />
				</div>
			</div>
		</>
	)
}
