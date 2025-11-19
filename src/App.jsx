import { HomePage } from './pages/HomePage.jsx'
import { Routes, Route } from 'react-router'
import { CheckoutPage } from './pages/CheckoutPage.jsx'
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
			</Routes>
		</>
	)
}

export default App
