import React from 'react'
import './CheckoutPage.css'
import { Header } from '../components/Header.jsx'
import { formatMoney } from '../utils/money.js'
import { useEffect, useState } from 'react'
import axios from 'axios'
import dayjs from 'dayjs'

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
					<div className='order-summary'>
						{cart.map(product => {
							const selectedDeliveryOption = deliveryOptions.find(option => {
								return option.id === product.deliveryOptionId
							})

							return (
								<div
									className='cart-item-container'
									key={product.product.id}>
									<div className='delivery-date'>
										Delivery date: {dayjs(selectedDeliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
									</div>

									<div className='cart-item-details-grid'>
										<img
											className='product-image'
											src={product.product.image}
										/>

										<div className='cart-item-details'>
											<div className='product-name'>{product.product.name}</div>
											<div className='product-price'>${formatMoney(product.product.priceCents)}</div>
											<div className='product-quantity'>
												<span>
													Quantity: <span className='quantity-label'>{product.quantity}</span>
												</span>
												<span className='update-quantity-link link-primary'>Update</span>
												<span className='delete-quantity-link link-primary'>Delete</span>
											</div>
										</div>

										<div className='delivery-options'>
											<div className='delivery-options-title'>Choose a delivery option:</div>

											{deliveryOptions.map(option => {
												let priceString = 'FREE Shipping'
												if (option.priceCents > 0) {
													priceString = `$${formatMoney(option.priceCents)} - Shipping`
												}

												return (
													<div
														key={option.id}
														className='delivery-option'>
														<input
															type='radio'
															className='delivery-option-input'
															name={`${product.id}`}
															defaultChecked={option.id === product.deliveryOptionId}
														/>
														<div>
															<div className='delivery-option-date'>
																{dayjs(option.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
															</div>
															<div className='delivery-option-price'>{priceString}</div>
														</div>
													</div>
												)
											})}
										</div>
									</div>
								</div>
							)
						})}
					</div>

					<div className='payment-summary'>
						{paymentSummary && (
							<>
								<div className='payment-summary-title'>Payment Summary</div>

								<div className='payment-summary-row'>
									<div>Items: {paymentSummary.totalItems}</div>
									<div className='payment-summary-money'>${formatMoney(paymentSummary.productCostCents)}</div>
								</div>

								<div className='payment-summary-row'>
									<div>Shipping &amp; handling:</div>
									<div className='payment-summary-money'>${formatMoney(paymentSummary.shippingCostCents)}</div>
								</div>

								<div className='payment-summary-row subtotal-row'>
									<div>Total before tax:</div>
									<div className='payment-summary-money'>${formatMoney(paymentSummary.totalCostBeforeTaxCents)}</div>
								</div>

								<div className='payment-summary-row'>
									<div>Estimated tax (10%):</div>
									<div className='payment-summary-money'>${formatMoney(paymentSummary.taxCents)}</div>
								</div>

								<div className='payment-summary-row total-row'>
									<div>Order total:</div>
									<div className='payment-summary-money'>${formatMoney(paymentSummary.totalCostCents)}</div>
								</div>

								<button className='place-order-button button-primary'>Place your order</button>
							</>
						)}
					</div>
				</div>
			</div>
		</>
	)
}
