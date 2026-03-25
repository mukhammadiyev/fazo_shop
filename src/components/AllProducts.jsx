import React, { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import '../styles/Filter.css'
function AllProducts() {
	const [filtererdPrice, setfiltererdPrice] = useState([])
	const {
		allProdcts = [],
		maxToMin = [],
		isMaxMin = false,
		grid = true,
		filters = {},
	} = useOutletContext() || {}

	useEffect(() => {
		const liveChanges = () => {
			const { minPrice = 0, maxPrice = Number.MAX_SAFE_INTEGER } = filters || {}

			const priceFilter = allProdcts.filter(card => {
				const numeric = Number(
					String(card.newPrice ?? '').replace(/[^0-9.-]+/g, '')
				)
				return numeric >= minPrice && numeric <= maxPrice
			})

			setfiltererdPrice(priceFilter)
		}
		liveChanges()
	}, [filters, allProdcts])

	const formatNumber = num => {
		return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
	}

	return (
		<div className={grid ? 'filter-content' : 'filter-content-column'} >
			{grid &&
				(isMaxMin ? maxToMin : filtererdPrice).map(product => (
					<div className='card' key={product.id}>
						<img src={product.img} alt={product.name} className='product_img' />
						<div className='price'>
							<span className='old_price'>
								{formatNumber(product.oldPrice)} сум
							</span>
							<span className='new_price'>
								{formatNumber(product.newPrice)} сум
							</span>
						</div>
						<h3 className='product_name'>{product.name}</h3>
						<div className='product_actions'>
							<i className='fa-solid fa-shopping-cart'></i>
							<i className='fa-regular fa-heart'></i>
							<i className='fa-solid fa-scale-balanced'></i>
						</div>
					</div>
				))}
			{!grid  &&
			(isMaxMin ? maxToMin : filtererdPrice).map((product)=>{
				return (
					<div className='card_column'>
				<img
					src={product.img}
					alt=''
					className='column_card_image'
				/>
				<div className='column_card_main_content'>
					<h3 className='column_product_name'>
						{product.name}
					</h3>
					<h4 className='column_card_secondary_content'>
						Brend: <span className='bolder'>Apple</span>
					</h4>
					<h4 className='column_card_secondary_content'>
						Ishlab chiqaruvchi davlat:<span className='bolder'>AQSH</span>
					</h4>
					<h4 className='column_card_secondary_content'>
						Turi:<span className='bolder'>{product.productType}</span>
					</h4>
				</div>
				<div className='column_card_main_content_controls'>
					<div className='price'>
						<span className='new_price'>{formatNumber(product.newPrice)} сум</span>
						<span className='old_price'>{formatNumber(product.oldPrice)} сум</span>
					</div>
					<button className='btn'>
						<i className='fa-solid fa-shopping-cart'></i>В корзину
					</button>
					<div className='flex '>
						<i className='fa-regular fa-heart'></i>|
						<i className='fa-solid fa-scale-balanced'></i>
					</div>
				</div>
			</div>
				)
			})
			}
		</div>
	)
}

export default AllProducts
