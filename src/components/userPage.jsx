import { signOut } from 'firebase/auth'
import React, { useEffect } from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import { authUsers } from '../../firebase/config.js'
import { useAuth } from '../context/useAuth'
import '../index.css'
import '../styles/userPage.css'

function UserPage() {
	const { currentUser, loading } = useAuth()
	const navigate = useNavigate()

	useEffect(() => {
		if (!loading && !currentUser) {
			navigate('/sign-up')
		}
	}, [currentUser, loading, navigate])

	if (loading) {
		return (
			<div className='container userPage-container'>
				<div className='userPage-content-wrapper'>
					<div className='loading'>Loading...</div>
				</div>
			</div>
		)
	}

	const handleLogout = async () => {
		try {
			await signOut(authUsers)
			console.log('User logged out successfully')
			// Redirect to home page after logout
			navigate('/')
		} catch (error) {
			console.error('Logout error:', error)
		}
	}

	return (
		<div className='container userPage-container'>
			<div className='userPage-navigation'>
				<div className='link-wrapper'>
					<Link to='/' className='page-link'>
						Главная
					</Link>
					<i className='fa-solid fa-angle-right'></i>
					<Link to='/user-page' className='page-link'>
						Личный кобинет
					</Link>
				</div>
			</div>
			<div className='userPage-content-wrapper'>
				<div className='user-fast-actions'>
					<div className='user-mini-about'>
						<div className='user-mini-about-content'>
							{currentUser ? (
								<img
									src={currentUser.photoURL}
									className='userPage-icon'
									alt='User avatar'
								/>
							) : (
								<i className='fa-solid fa-user userPage-icon'></i>
							)}
							<h2 className='user-mini-info'>
								{currentUser ? currentUser.displayName : 'Guest User'}
								<span>
									{currentUser.phoneNumber
										? currentUser.phoneNumber
										: 'неопределенный'}
								</span>
							</h2>
						</div>
					</div>
					<ul className='fast-actions-list'>
						<li>
							<i className='fa-solid fa-cart-shopping userPage-icon'></i>
							<a href='#' className='fast-action'>
								Мои рассрочки
							</a>
						</li>
						<li>
							<i className='fa-solid fa-money-check-dollar userPage-icon'></i>
							<a href='#' className='fast-action'>
								История платежей
							</a>
						</li>
						<li>
							<i className='fa-solid fa-clock userPage-icon'></i>
							<a href='#' className='fast-action'>
								Онлайн заказы
							</a>
						</li>
						<li>
							<i className='fa-solid fa-arrow-right-from-bracket userPage-icon'></i>
							<button onClick={handleLogout} className='fast-action logout'>
								Выйти
							</button>
						</li>
					</ul>
				</div>
				<Outlet context={{ currentUser }} />
			</div>
		</div>
	)
}

export default UserPage
