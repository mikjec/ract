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
		axios
			.get('/api/delivery-options?expand=estimatedDeliveryTime')
			.then(response => {
				setDeliveryOptions(response.data)
			})
			.catch(e => {
				console.error(e.message)
			})

		axios
			.get('/api/payment-summary')
			.then(response => {
				setPaymentSummary(response.data)
			})
			.catch(e => {
				console.error(e.message)
			})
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
