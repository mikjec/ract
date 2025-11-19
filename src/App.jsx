import { HomePage } from './pages/HomePage.jsx'
import { Routes, Route } from 'react-router'
import './App.css'

function App() {
	return (
		<>
			<Routes>
				<Route
					// path='/'
					index
					element={<HomePage />}
				/>
				<Route
					path='checkout'
					element={<div>Test checkout page</div>}
				/>
			</Routes>
		</>
	)
}

export default App
