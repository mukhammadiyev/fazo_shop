import { Link, useNavigate } from 'react-router-dom'
import '../styles/Navbar.css'
import navbarLogo from '/navbar_logo.svg'

const topLinks = [
	{ label: 'Наши магазины', href: '#' },
	{ label: 'B2B продажи', href: '#' },
	{ label: 'Покупка в рассрочку', href: '#' },
	{ label: 'Способы оплаты', href: '#' },
	{ label: 'Гарантия на товары', href: '#' },
]

const productLinks = [
	{ label: 'Фильтрация', to:"/filter" },
	{ label: 'Моноблоки', to:"/" },
	{ label: 'Телефоны, планшеты', to:"/" },
	{ label: 'Ноутбуки', to:"/" },
	{ label: 'Комплектующие', to:"/" },
	{ label: 'Сетевое оборудование', to:"/" },
	{ label: 'Оргтехника', to:"/" },
]

const userActions = [
	{ icon: 'fa-user', label: 'Войти', type: 'user' },
	{ icon: 'fa-scale-balanced', label: 'Сравнение', type: 'choosed' },
	{ icon: 'fa-heart', label: 'Избранное', type: 'liked' },
	{ icon: 'fa-cart-shopping', label: 'Корзина', type: 'cart' },
]

function Navbar({
	setMenu,
	category,
	setCategory,
	likedProducts,
	choosedProducts,
	cartProducts,
	currentUser,
}) {
	const navigate = useNavigate()
	const getActionCount = type => {
		switch (type) {
			case 'liked':
				return Object.values(likedProducts).filter(Boolean).length
			case 'choosed':
				return Object.values(choosedProducts).filter(Boolean).length
			case 'cart':
				return Object.values(cartProducts).filter(Boolean).length
			default:
				return 0
		}
	}

	// Get user action label based on authentication state
	const getUserActionLabel = () => {
		return currentUser ? 'Aккаунт' : 'Войти'
	}

	return (
		<nav className={category ? 'nav--bg sticky' : 'nav--bg'}>
			<div className='navbar_top'>
				<div className='container'>
					<img
						width={80}
						height={30}
						src={navbarLogo}
						alt='navbar_logo'
						className='navbar_logo_responsive'
					/>
					<div className='location_links'>
						<div className='location'>
							<i className='fa-solid fa-location-dot'></i>
							Ташкент
						</div>
						<ul>
							{topLinks.map(link => (
								<li key={link.label}>
									<span>{link.label}</span>
								</li>
							))}
						</ul>
						<div className='changel_lang_num'>
							<a href='tel:+998951235588' className='tel_num'>
								<i className='fa-solid fa-phone'></i>
								+998 95 123 55 88
							</a>
							<select>
								<option>Рус</option>
								<option>Eng</option>
								<option>Uzb</option>
							</select>
						</div>
					</div>
				</div>
			</div>
			<div className='navbar_main'>
				<div className='navbar_main_container container'>
					<img
						width={120}
						height={36}
						src={navbarLogo}
						alt='navbar_logo'
						className='navbar_logo'
						onClick={() => navigate('/')}
					/>
					<i
						onClick={() => setMenu(true)}
						className='phone_menu fa-solid fa-bars'
					></i>
					<form className='navbar_finder_categories'>
						<div className='find_section'>
							<select>
								<option>Все категории</option>
								<option>Телефоны</option>
								<option>Ноутбуки</option>
							</select>
							<input required placeholder='Телефоны и бытовая' type='text' />
							<i className='voice_find fa-solid fa-microphone'></i>
						</div>
						<button className='search_btn'>
							<i className='fa-solid fa-magnifying-glass'></i>
							<span className='find_btn_search'>Поиск</span>
						</button>
					</form>
					<div className='user_actions'>
						{userActions.map(action => (
							<button
								className='user_action'
								key={action.label}
								onClick={() => {
									if (action.type === 'user') {
										if (currentUser) {
											navigate('/user-page')
										} else {
											navigate('/sign-up')
										}
									}
								}}
							>
								{action.type === 'user' && currentUser ? (
									<img
										src={currentUser.photoURL || '/logo_images/user.png'}
										alt='User profile'
										className='user-profile-image'
										style={{
											width: '20px',
											height: '20px',
											borderRadius: '50%',
											objectFit: 'cover',
										}}
									/>
								) : (
									<i className={`fa-solid ${action.icon}`}>
										{action.type !== 'user' &&
											getActionCount(action.type) > 0 && (
												<span className='action_count_title'>
													{getActionCount(action.type)}
												</span>
											)}
									</i>
								)}
								{action.type === 'user' ? getUserActionLabel() : action.label}
							</button>
						))}
					</div>
				</div>
			</div>
			<div className='navbar_product_links_container container'>
				<Link to={category ? '/' : '/category/wifi'}>
					<button
						onClick={() => {
							setCategory(!category)
						}}
						className='categories_btn btn'
					>
						{category ? (
							<i className='fa-solid fa-xmark'></i>
						) : (
							<i className='fa-solid fa-bars'></i>
						)}
						Категории
					</button>
				</Link>
				<ul className='nav_product_links' aria-label='Product navigation'>
					{productLinks.map(link => (
						<li key={link.label}>
							<Link to={link.to} >{link.label}</Link>
						</li>
					))}
				</ul>
			</div>
		</nav>
	)
}

export default Navbar
