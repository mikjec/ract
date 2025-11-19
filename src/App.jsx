import { HomePage } from './pages/HomePage.jsx'
import { Routes, Route } from 'react-router'
import { CheckoutPage } from './pages/CheckoutPage.jsx'
import { OrdersPage } from './pages/OrdersPage.jsx'
import './App.css'

function App() {
	return (
		<>
			<title>Checkout</title>
			<Routes>
				<Route
					// path='/'
					index
					element={<HomePage />}
				/>
				<Route
					path='checkout'
					element={<CheckoutPage />}
				/>
				<Route
					path='orders'
					element={<OrdersPage />}
				/>
			</Routes>
		</>
	)
}

export default App
