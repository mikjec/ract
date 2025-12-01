import React from 'react'
import { formatMoney } from '../../utils/money'
import dayjs from 'dayjs'
import { DeliveryOptions } from './DeliveryOptions'

export function OrderSummary({ cart, deliveryOptions, loadCart }) {
	return (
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
							Delivery date: {dayjs(selectedDeliveryOption?.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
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
							<DeliveryOptions
								deliveryOptions={deliveryOptions}
								loadCart={loadCart}
								product={product}
							/>
						</div>
					</div>
				)
			})}
		</div>
	)
}
