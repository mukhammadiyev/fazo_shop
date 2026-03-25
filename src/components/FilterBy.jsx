import { collection, onSnapshot } from 'firebase/firestore'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { BiMenuAltLeft } from 'react-icons/bi'
import { CiGrid2H, CiGrid41 } from 'react-icons/ci'
import { TbCoins } from 'react-icons/tb'
import { Link, Outlet } from 'react-router-dom'
import { db } from '../../firebase/config.js'
import '../styles/Filter.css'
function FilterBy() {
	const [allProdcts, setAllProducts] = useState([])
	const [isMaxMin, setIsMaxMin] = useState(false)
	const [grid , setGrid] = useState(true)
	const [maxToMin, setMaxToMin] = useState([])
	const [filters, setFilters] = useState({
		minPrice: 200000,
		maxPrice: 2000000,
		availabilityToday: true,
		brands: [],
		batteryCapacities: [],
		countries: [],
		minValueText: 'от 200,000',
		maxValueText: 'до 12,000,000',
	})
	const minValueRef = useRef(null)
	const maxValueRef = useRef(null)
	const rangeFillRef = useRef(null)
	const minPriceRef = useRef(null)
	const maxPriceRef = useRef(null)
	const formRef = useRef(null)

	const handleFilterToggle = event => {
		const icon = event.currentTarget
		const filterGroup = icon.closest('.filter-group')
		icon.classList.toggle('rotatedminus')
		filterGroup.classList.toggle('default-flex')
	}

	const validateRange = useCallback(() => {
		if (
			!minPriceRef.current ||
			!maxPriceRef.current ||
			!rangeFillRef.current ||
			!minValueRef.current ||
			!maxValueRef.current
		)
			return

		const MIN_BOUND = 0
		const MAX_BOUND = 3000000
		const MIN_GAP = 100000

		let rawMin = parseInt(minPriceRef.current.value)
		let rawMax = parseInt(maxPriceRef.current.value)

		// Clamp to bounds
		let minPrice = Math.min(Math.max(rawMin, MIN_BOUND), MAX_BOUND)
		let maxPrice = Math.min(Math.max(rawMax, MIN_BOUND), MAX_BOUND)

		// Determine which control moved (compare to last filters)
		const minChanged =
			minPrice !== filters.minPrice && maxPrice === filters.maxPrice
		const maxChanged =
			maxPrice !== filters.maxPrice && minPrice === filters.minPrice

		// Ensure ordering
		if (minPrice > maxPrice) {
			const tempValue = maxPrice
			maxPrice = minPrice
			minPrice = tempValue
		}

		// Enforce minimal gap
		if (maxPrice - minPrice < MIN_GAP) {
			if (minChanged) {
				maxPrice = Math.min(minPrice + MIN_GAP, MAX_BOUND)
				minPrice = Math.max(maxPrice - MIN_GAP, MIN_BOUND)
			} else if (maxChanged) {
				minPrice = Math.max(maxPrice - MIN_GAP, MIN_BOUND)
				maxPrice = Math.min(minPrice + MIN_GAP, MAX_BOUND)
			} else {
				// Default: expand max to satisfy gap
				maxPrice = Math.min(minPrice + MIN_GAP, MAX_BOUND)
				minPrice = Math.max(maxPrice - MIN_GAP, MIN_BOUND)
			}
		}

		// Sync input refs in case we clamped/adjusted
		if (minPriceRef.current.value !== String(minPrice)) {
			minPriceRef.current.value = String(minPrice)
		}
		if (maxPriceRef.current.value !== String(maxPrice)) {
			maxPriceRef.current.value = String(maxPrice)
		}

		const minPercentage =
			((minPrice - MIN_BOUND) / (MAX_BOUND - MIN_BOUND)) * 100
		const maxPercentage =
			((maxPrice - MIN_BOUND) / (MAX_BOUND - MIN_BOUND)) * 100

		rangeFillRef.current.style.left = minPercentage + '%'
		rangeFillRef.current.style.width =
			Math.max(0, maxPercentage - minPercentage) + '%'

		// Format numbers with comma separators for thousands
		const formatNumber = num => {
			return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
		}

		minValueRef.current.textContent = 'от' + ' ' + formatNumber(minPrice)
		maxValueRef.current.textContent = 'до' + ' ' + formatNumber(maxPrice)

		setFilters(prev => ({
			...prev,
			minPrice,
			maxPrice,
			minValueText: 'от ' + formatNumber(minPrice),
			maxValueText: 'до ' + formatNumber(maxPrice),
		}))
	}, [filters.minPrice, filters.maxPrice])

	const handleFilter = useCallback(() => {
		if (!formRef.current) return

		const formElement = formRef.current
		const selectedBrands = Array.from(
			formElement.querySelectorAll('input[name="brand"]:checked')
		).map(input => input.value)
		const selectedBatteries = Array.from(
			formElement.querySelectorAll('input[name="batteryCapacity"]:checked')
		).map(input => input.value)
		const selectedCountries = Array.from(
			formElement.querySelectorAll('input[name="country"]:checked')
		).map(input => input.value)
		const availabilityToday = !!formElement.querySelector(
			'input[name="availabilityToday"]'
		)?.checked

		const minPrice = minPriceRef.current
			? parseInt(minPriceRef.current.value)
			: filters.minPrice
		const maxPrice = maxPriceRef.current
			? parseInt(maxPriceRef.current.value)
			: filters.maxPrice

		setFilters({
			minPrice,
			maxPrice,
			availabilityToday,
			brands: selectedBrands,
			batteryCapacities: selectedBatteries,
			countries: selectedCountries,
			minValueText: `от ${
				minValueRef.current?.textContent?.replace('от ', '') || ''
			}`,
			maxValueText: `до ${
				maxValueRef.current?.textContent?.replace('до ', '') || ''
			}`,
		})
	}, [filters.minPrice, filters.maxPrice])

	useEffect(() => {
		// Wait for refs to be ready
		const timer = setTimeout(() => {
			validateRange()
			// capture initial checkboxes as well
			handleFilter()
		}, 100)

		return () => clearTimeout(timer)
	}, [handleFilter, validateRange])

	useEffect(() => {
		// Add event listeners to range inputs after refs are ready
		const minPriceElement = minPriceRef.current
		const maxPriceElement = maxPriceRef.current

		if (minPriceElement) {
			minPriceElement.addEventListener('input', validateRange)
		}
		if (maxPriceElement) {
			maxPriceElement.addEventListener('input', validateRange)
		}

		// Cleanup event listeners
		return () => {
			if (minPriceElement) {
				minPriceElement.removeEventListener('input', validateRange)
			}
			if (maxPriceElement) {
				maxPriceElement.removeEventListener('input', validateRange)
			}
		}
	}, [validateRange])

	useEffect(() => {
		const unsubscribe = onSnapshot(
			collection(db, 'products'),
			querySnapshot => {
				const datas = []
				querySnapshot.forEach(doc => {
					datas.push({ id: doc.id, ...doc.data() })
				})
				const nonTests = datas.filter(data => data.prCategory !== 'test')
				const parsePrice = value => {
					const numeric = String(value ?? '').replace(/[^0-9.-]+/g, '')
					const n = Number(numeric)
					return Number.isFinite(n) ? n : 0
				}
				const maxtoMinim = [...nonTests].sort(
					(a, b) => parsePrice(b.newPrice) - parsePrice(a.newPrice)
				)
				setMaxToMin(maxtoMinim)
				setAllProducts(nonTests)
			}
		)
		return () => unsubscribe()
	}, [setAllProducts, setMaxToMin])

	return (
		<div className='container filter--container'>
			<div className='page-navigation'>
				<div className='link-wrapper'>
					<Link to='/' className='page-link'>
						Главная
					</Link>
					<i className='fa-solid fa-angle-right'></i>
					<Link to='/filter' className='page-link'>
						Фильтр
					</Link>
					<i className='fa-solid fa-angle-right'></i>
					<Link to='/filter' className='page-link'>
					Все продукты
					</Link>
				</div>
				<div className='product-page-count'>Товаров 24 / 48</div>
			</div>
			<div className='filter--page-content'>
				<div className='filter--backdrop'>
					<h1 className='filter--name'>Телефоны, планшеты</h1>
					<div className='filter--controls'>
						<form className='filter-form' ref={formRef} onChange={handleFilter}>
							<div className='filter-group default-flex'>
								<div className='filter-header'>
									<span className='filter-title'>Цена (сум)</span>
									<i
										className='fa-solid fa-angle-up'
										onClick={handleFilterToggle}
									></i>
								</div>
								<div className='content-show-hide'>
									<div className='price-content'>
										<p ref={minValueRef}>200,000</p>
										<p ref={maxValueRef}>1,200,000</p>
									</div>
									<div className='range-slider'>
										<div className='range-fill' ref={rangeFillRef}></div>
										<input
											ref={minPriceRef}
											type='range'
											className='min-price'
											defaultValue='200000'
											min='0'
											max='3000000'
											step='1000'
										/>
										<input
											ref={maxPriceRef}
											type='range'
											className='max-price'
											defaultValue='2000000'
											min='0'
											max='3000000'
											step='1000'
										/>
									</div>
								</div>
							</div>

							{/* Availability */}
							<div className='filter-group default-flex'>
								<div className='filter-header'>
									<span className='filter-title'>Наличие</span>
									<i
										className='fa-solid fa-angle-up'
										onClick={handleFilterToggle}
									></i>
								</div>
								<div className='content-show-hide'>
									<label className='flex getToday'>
										<input
											type='checkbox'
											name='availabilityToday'
											defaultChecked
										/>
										Забрать сегодня
									</label>
								</div>
							</div>

							{/* Brand */}
							<div className='filter-group default-flex'>
								<div className='filter-header'>
									<span className='filter-title'>Бренд</span>
									<i
										className='fa-solid fa-angle-up'
										onClick={handleFilterToggle}
									></i>
								</div>
								<div className='content-show-hide'>
									<label className='clear-btn gap8 flex'>
										<input type='checkbox' name='brand' value='LG' /> LG (30)
									</label>
									<label className='clear-btn gap8 flex'>
										<input
											type='checkbox'
											name='brand'
											value='Samsung'
											defaultChecked
										/>{' '}
										Samsung (30)
									</label>
									<label className='clear-btn gap8 flex'>
										<input type='checkbox' name='brand' value='Artel' /> Artel
										(7)
									</label>
									<label className='clear-btn gap8 flex'>
										<input type='checkbox' name='brand' value='Huawei' /> Huawei
										(30)
									</label>
								</div>
							</div>

							{/* Battery Capacity */}
							<div className='filter-group default-flex'>
								<div className='filter-header'>
									<span className='filter-title'>Емкость аккумулятора</span>
									<i
										className='fa-solid fa-angle-up'
										onClick={handleFilterToggle}
									></i>
								</div>
								<div className='content-show-hide'>
									<label className='clear-btn gap8 flex'>
										<input
											type='checkbox'
											name='batteryCapacity'
											value='1821'
										/>{' '}
										1821 мА·ч
									</label>
									<label className='clear-btn gap8 flex'>
										<input
											type='checkbox'
											name='batteryCapacity'
											value='3000'
										/>{' '}
										3000 мА·ч
									</label>
									<label className='clear-btn gap8 flex'>
										<input
											type='checkbox'
											name='batteryCapacity'
											value='4500'
										/>{' '}
										4500 мА·ч
									</label>
									<label className='clear-btn gap8 flex'>
										<input
											type='checkbox'
											name='batteryCapacity'
											value='5000'
										/>{' '}
										5000 мА·ч
									</label>
								</div>
							</div>

							{/* Country of Manufacture */}
							<div className='filter-group default-flex'>
								<div className='filter-header'>
									<span className='filter-title'>Страна производитель</span>
									<i
										className='fa-solid fa-angle-up'
										onClick={handleFilterToggle}
									></i>
								</div>
								<div className='content-show-hide'>
									<label className='clear-btn gap8 flex'>
										<input type='checkbox' name='country' value='Вьетнам' />{' '}
										Вьетнам
									</label>
									<label className='clear-btn gap8 flex'>
										<input type='checkbox' name='country' value='Китай' /> Китай
									</label>
									<label className='clear-btn gap8 flex'>
										<input type='checkbox' name='country' value='Artel' /> Artel
									</label>
									<label className='clear-btn gap8 flex'>
										<input type='checkbox' name='country' value='Huawei' />{' '}
										Huawei
									</label>
								</div>
							</div>

							{/* Submit Button */}
							<button
								type='button'
								onClick={() => handleFilter()}
								className='submit-btn'
							>
								Показать
							</button>
						</form>
					</div>
				</div>
				<div className='filter-content-backdrop'>
					<div className='content-vision'>
						<div className='vision-filter'>
							<button
								className={isMaxMin ? 'clear-btn activated-text' : 'clear-btn'}
								onClick={() => setIsMaxMin(!isMaxMin)}
							>
								<TbCoins className='vision-icon' />
								По цене
							</button>
							<button className='clear-btn'>
								<BiMenuAltLeft className='vision-icon' />
								По популярности
							</button>
						</div>
						<div className='vision flex'>
							<CiGrid41 onClick={()=>setGrid(true)} className={grid ? 'vision-icon activated-text' : 'vision-icon'  } />
							<CiGrid2H onClick={()=>setGrid(false)} className={!grid ? 'vision-icon activated-text' : 'vision-icon'  } />
						</div>
					</div>
					<Outlet
						context={{
							maxToMin,
							isMaxMin,
							allProdcts,
							setAllProducts,
							filters,
							grid,
						}}
					/>
				</div>
			</div>
		</div>
	)
}

export default FilterBy
