import React from 'react'
import { formatMoney } from '../../utils/money'
import dayjs from 'dayjs'
import axios from 'axios'

export function DeliveryOptions({ deliveryOptions, product, loadCart }) {
	return (
		<div className='delivery-options'>
			<div className='delivery-options-title'>Choose a delivery option:</div>

			{deliveryOptions.map(option => {
				let priceString = 'FREE Shipping'
				if (option.priceCents > 0) {
					priceString = `$${formatMoney(option.priceCents)} - Shipping`
				}

				const updateDeliveryOption = async () => {
					await axios.put(`/api/cart-items/${product.product.id}`, {
						deliveryOptionId: option.id,
					})
					loadCart()
				}

				return (
					<div
						key={option.id}
						className='delivery-option'
						onClick={updateDeliveryOption}>
						<input
							type='radio'
							className='delivery-option-input'
							name={`delivery-option-input-${product.id}`}
							checked={option.id === product.deliveryOptionId}
							onChange={() => {}}
						/>
						<div>
							<div className='delivery-option-date'>{dayjs(option.estimatedDeliveryTimeMs).format('dddd, MMMM D')}</div>
							<div className='delivery-option-price'>{priceString}</div>
						</div>
					</div>
				)
			})}
		</div>
	)
}
