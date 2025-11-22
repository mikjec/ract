import React from 'react'
import { formatMoney } from '../../utils/money'
import dayjs from 'dayjs'

export function DeliveryOptions({ deliveryOptions, product }) {
	return (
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
							<div className='delivery-option-date'>{dayjs(option.estimatedDeliveryTimeMs).format('dddd, MMMM D')}</div>
							<div className='delivery-option-price'>{priceString}</div>
						</div>
					</div>
				)
			})}
		</div>
	)
}
