import { onAuthStateChanged } from 'firebase/auth'
import { useEffect, useRef, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { authUsers } from '../../firebase/config.js'
import Category from '../components/Category.jsx'
import Footer from '../components/Footer'
import Menu from '../components/Menu'
import Navbar from '../components/Navbar'

function HomeLayout() {
	const [menu, setMenu] = useState(false)
	const [category, setCategory] = useState(false)
	const [likedProducts, setLikedProducts] = useState(() => {
		try {
			const stored = localStorage.getItem('likedProducts')
			return stored ? JSON.parse(stored) : {}
		} catch (error) {
			console.warn('Failed to read likedProducts from localStorage', error)
			return {}
		}
	})
	const [choosedProducts, setChoosedProducts] = useState(() => {
		try {
			const stored = localStorage.getItem('choosedProducts')
			return stored ? JSON.parse(stored) : {}
		} catch (error) {
			console.warn('Failed to read choosedProducts from localStorage', error)
			return {}
		}
	})
	const [cartProducts, setCartProducts] = useState(() => {
		try {
			const stored = localStorage.getItem('cartProducts')
			return stored ? JSON.parse(stored) : {}
		} catch (error) {
			console.warn('Failed to read cartProducts from localStorage', error)
			return {}
		}
	})
	const [currentUser, setCurrentUser] = useState(null)
	const userImg = useRef(null)

	useEffect(() => {
		const unsubscribe = onAuthStateChanged(authUsers, user => {
			setCurrentUser(user)
		})

		return () => unsubscribe()
	}, [])

	useEffect(() => {
		try {
			localStorage.setItem('likedProducts', JSON.stringify(likedProducts))
		} catch (error) {
			console.warn('Failed to write likedProducts to localStorage', error)
		}
	}, [likedProducts])

	useEffect(() => {
		try {
			localStorage.setItem('choosedProducts', JSON.stringify(choosedProducts))
		} catch (error) {
			console.warn('Failed to write choosedProducts to localStorage', error)
		}
	}, [choosedProducts])

	useEffect(() => {
		try {
			localStorage.setItem('cartProducts', JSON.stringify(cartProducts))
		} catch (error) {
			console.warn('Failed to write cartProducts to localStorage', error)
		}
	}, [cartProducts])

	return (
		<div className='homeLayout'>
			<Navbar
				category={category}
				setCategory={setCategory}
				setMenu={setMenu}
				likedProducts={likedProducts}
				choosedProducts={choosedProducts}
				cartProducts={cartProducts}
				userImg={userImg}
				currentUser={currentUser}
			/>
			<Category category={category} />
			<Outlet
				context={{
					likedProducts,
					setLikedProducts,
					choosedProducts,
					setChoosedProducts,
					cartProducts,
					setCartProducts,
					userImg,
					currentUser,
				}}
			/>
			{menu && <Menu setMenu={setMenu} />}
			<Footer />
		</div>
	)
}

export default HomeLayout
