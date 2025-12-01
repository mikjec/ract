import React, { useEffect } from 'react'
import './HomePage.css'
import { Header } from '../../components/Header.jsx'
import { useState } from 'react'
import axios from 'axios'
import { ProductsGrid } from '../home/ProductsGrid.jsx'

export function HomePage({ cart, loadCart }) {
	const [products, setProducts] = useState([])

	useEffect(() => {
		const getHomeData = async () => {
			try {
				const response = await axios.get('/api/products')
				setProducts(response.data)
			} catch (e) {
				console.error(e.message)
			}
		}

		getHomeData()
	}, [])

	// async function fetchData() {
	// 	try {
	// 		const response = await fetch('http://localhost:3000/api/products')
	// 		if (!response.ok) {
	// 			throw new Error(`Response status: ${response.status}`)
	// 		}
	// 		const data = await response.json()
	// 		setProducts(data)
	// 	} catch (e) {
	// 		console.error(e.message)
	// 	}
	// }

	return (
		<>
			<Header cart={cart} />
			<div className='home-page'>
				<ProductsGrid products={products} loadCart={loadCart}/>
			</div>
		</>
	)
}
