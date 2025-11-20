import { HomePage } from './pages/HomePage.jsx'
import { Routes, Route } from 'react-router'
import { CheckoutPage } from './pages/CheckoutPage.jsx'
import { OrdersPage } from './pages/OrdersPage.jsx'
import { TrackPage } from './pages/TrackPage.jsx'
import { ErrorPage } from './pages/ErrorPage.jsx'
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
				<Route
					path='tracking'
					element={<TrackPage />}
				/>
				<Route
					path='*'
					element={<ErrorPage />}
				/>
			</Routes>
		</>
	)
}

export default App
