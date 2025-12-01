import { HomePage } from './pages/home/HomePage.jsx'
import { Routes, Route } from 'react-router'
import { CheckoutPage } from './pages/checkout/CheckoutPage.jsx'
import { OrdersPage } from './pages/orders/OrdersPage.jsx'
import { TrackPage } from './pages/TrackPage.jsx'
import { ErrorPage } from './pages/ErrorPage.jsx'
import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
	const [cart, setCart] = useState([])

	const fetchCart = async () => {
		try {
			const response = await axios.get('/api/cart-items?expand=product')
			setCart(response.data)
		} catch (e) {
			console.error(e.message)
		}
	}

	useEffect(() => {
		fetchCart()
	}, [])
	return (
		<>
			<title>Checkout</title>
			<Routes>
				<Route
					// path='/'
					index
					element={
						<HomePage
							cart={cart}
							loadCart={fetchCart}
						/>
					}
				/>
				<Route
					path='checkout'
					element={
						<CheckoutPage
							loadCart={fetchCart}
							cart={cart}
						/>
					}
				/>
				<Route
					path='orders'
					element={<OrdersPage cart={cart} />}
				/>
				<Route
					path='tracking'
					element={<TrackPage cart={cart} />}
				/>
				<Route
					path='*'
					element={<ErrorPage cart={cart} />}
				/>
			</Routes>
		</>
	)
}

export default App
