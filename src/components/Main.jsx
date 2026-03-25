import { collection, onSnapshot } from 'firebase/firestore'
import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import '../styles/Main.css'
// SWIPER
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import { db } from '../../firebase/config'
import Header from '../components/Header.jsx'

function Main() {
	const {
		likedProducts,
		setLikedProducts,
		choosedProducts,
		setChoosedProducts,
		cartProducts,
		setCartProducts,
	} = useOutletContext()

	const [deals, setDeals] = useState([])
	const [cheapers, setCheapers] = useState([])
	const [recs, setRecs] = useState([])

	useEffect(() => {
		const unsubscribe = onSnapshot(
			collection(db, 'products'),
			querySnapshot => {
				const datas = []
				querySnapshot.forEach(doc => {
					datas.push({ id: doc.id, ...doc.data() })
				})
				const dealsData = datas.filter(data => data.prCategory === 'deals')
				const cheapersData = datas.filter(
					data => data.prCategory === 'cheapers'
				)
				const recsData = datas.filter(data => data.prCategory === 'recs')
				setDeals(dealsData)
				setCheapers(cheapersData)
				setRecs(recsData)
			}
		)
		return () => unsubscribe()
	}, [setRecs, setCheapers, setDeals])

	const toggleLike = id => {
		setLikedProducts(prev => ({
			...prev,
			[id]: !prev[id],
		}))
	}

	const toggleCart = id => {
		setCartProducts(prev => ({
			...prev,
			[id]: !prev[id],
		}))
	}

	const toggleBuy = id => {
		setChoosedProducts(prev => ({
			...prev,
			[id]: !prev[id],
		}))
	}

	const renderLikeIcon = id =>
		likedProducts[id] ? (
			<i onClick={() => toggleLike(id)} className='fa-solid fa-heart liked'></i>
		) : (
			<i onClick={() => toggleLike(id)} className='fa-regular fa-heart'></i>
		)

	const renderCartIcon = id =>
		cartProducts[id] ? (
			<i
				onClick={() => toggleCart(id)}
				className='fa-solid fa-shopping-cart added'
			></i>
		) : (
			<i
				onClick={() => toggleCart(id)}
				className='fa-solid fa-shopping-cart'
			></i>
		)

	const renderChooseIcon = id =>
		choosedProducts[id] ? (
			<i
				onClick={() => toggleBuy(id)}
				className='fa-solid fa-scale-balanced added'
			></i>
		) : (
			<i
				onClick={() => toggleBuy(id)}
				className='fa-solid fa-scale-balanced'
			></i>
		)

	return (
		<main>
			<Header />
			<section className='container main_container'>
				<div className='hot_dels'>
					<div className='theme'>
						<h2>Горящие предложения</h2>
						<a href='#'>
							Посмотреть все <i className='fa-solid fa-arrow-right'></i>
						</a>
					</div>
					<div className='cards'>
						{deals &&
							deals.map(data => (
								<div className='card' key={data.id}>
									<div className='discount_badge'>{data.discount}%</div>
									<img src={data.img} alt={data.name} className='product_img' />
									<div className='price'>
										<span className='old_price'>{data.newPrice} сум</span>
										<span className='new_price'>{data.oldPrice} сум</span>
									</div>
									<h3 className='product_name'>{data.name}</h3>
									<div className='deadline_wrapper'>
										<div className='deadline_timer'>
											Предложение заканчивается через:
											<div className='deadline_time'>
												<p className='__time'>27</p>
												<p className='__time'>21</p>
												<p className='__time'>32</p>
												<p className='__time'>05</p>
											</div>
										</div>
										<div className='deadline_info'>
											<p className='infos'>ДНЕЙ</p>
											<p className='infos'>ЧАСОВ</p>
											<p className='infos'>МИНУТ</p>
											<p className='infos'>СЕКУНД</p>
										</div>
									</div>
									<div className='product_actions'>
										{renderCartIcon(data.id)}
										{renderLikeIcon(data.id)}
										{renderChooseIcon(data.id)}
									</div>
								</div>
							))}
						{deals.length === 0 && (
							<p className='no_products'>Нет товаров deals</p>
						)}
					</div>
				</div>
			</section>
			{/* SWIPER */}
			<section className='container main_container'>
				<div className='popular_categories'>
					<div className='theme'>
						<h2>Популярные категории</h2>
						<a href='/category'>
							Посмотреть все <i className='fa-solid fa-arrow-right'></i>
						</a>
					</div>
					<div className='categories_swiper'>
						<Swiper
							className='category_swiper'
							loop={true}
							allowTouchMove={true}
							slidesPerView={1}
							navigation={false}
							autoplay={true}
							modules={[Navigation, Autoplay]}
						>
							<SwiperSlide className='category_slide'>
								<div className='category_card'>
									<h3>Компьютеры</h3>
									<img src='/category_blok.png' alt='' />
								</div>
								<div className='category_card'>
									<h3>
										Телефоны,
										<br />
										планшеты
									</h3>
									<img src='/category_phone.png' alt='' />
								</div>
								<div className='category_card'>
									<h3>Ноутбуки</h3>
									<img src='/category_laptop.png' alt='' />
								</div>
								<div className='category_card'>
									<h3>Товары для офиса</h3>
									<img src='/category_cam.png' alt='' />
								</div>
							</SwiperSlide>
							<SwiperSlide className='category_slide'>
								<div className='category_card'>
									<h3>Компьютеры</h3>
									<img src='/category_blok.png' alt='' />
								</div>
								<div className='category_card'>
									<h3>
										Телефоны,
										<br />
										планшеты
									</h3>
									<img src='/category_phone.png' alt='' />
								</div>
								<div className='category_card'>
									<h3>Ноутбуки</h3>
									<img src='/category_laptop.png' alt='' />
								</div>
								<div className='category_card'>
									<h3>Товары для офиса</h3>
									<img src='/category_cam.png' alt='' />
								</div>
							</SwiperSlide>
							<SwiperSlide className='category_slide'>
								<div className='category_card'>
									<h3>Компьютеры</h3>
									<img src='/category_blok.png' alt='' />
								</div>
								<div className='category_card'>
									<h3>
										Телефоны,
										<br />
										планшеты
									</h3>
									<img src='/category_phone.png' alt='' />
								</div>
								<div className='category_card'>
									<h3>Ноутбуки</h3>
									<img src='/category_laptop.png' alt='' />
								</div>
								<div className='category_card'>
									<h3>Товары для офиса</h3>
									<img src='/category_cam.png' alt='' />
								</div>
							</SwiperSlide>
						</Swiper>
					</div>
				</div>
			</section>
			<Swiper
				className='ads_swiper'
				loop={true}
				allowTouchMove={true}
				slidesPerView={1}
				navigation={true}
				autoplay={true}
				pagination={{ clickable: true }}
				modules={[Navigation, Pagination, Autoplay]}
			>
				{[1, 2, 3].map(i => (
					<SwiperSlide key={i}>
						<div className='ads_slide'>
							<div>
								<h2>Apple iPhone X 64 ГБ</h2>
								<p>
									Совершенно новый дисплей Super Retina с диагональю 5,8 дюйма,
									который удобно лежит в руке и потрясающие выглядит, — это и
									есть iPhone X.
								</p>
							</div>
							<img
								width={310}
								height={277}
								src='/iphones.png'
								className='ads_image'
								alt=''
							/>
							<div>
								<h3 className='ads_price'>1 250 900 Сум</h3>
								<h3 className='ads_old_price'>2 220 900 Сум</h3>
								<a href='#' className='btn ads_btn'>
									Показать еще
								</a>
							</div>
						</div>
					</SwiperSlide>
				))}
			</Swiper>
			<section className='container main_container'>
				<div className='hot_dels'>
					<div className='theme'>
						<h2>
							Товары
							<br />
							дешевле:
						</h2>
						<a href='#'>
							Посмотреть все <i className='fa-solid fa-arrow-right'></i>
						</a>
					</div>
					<div className='cards main_cards'>
						{cheapers &&
							cheapers.map(data => (
								<div className='card' key={data.id}>
									<img src={data.img} alt={data.name} className='product_img' />
									<div className='price'>
										<span className='old_price'>{data.oldPrice} сум</span>
										<span className='new_price'>{data.newPrice} сум</span>
									</div>
									<h3 className='product_name'>{data.name}</h3>
									<div className='product_actions'>
										{renderCartIcon(data.id)}
										{renderLikeIcon(data.id)}
										{renderChooseIcon(data.id)}
									</div>
								</div>
							))}
						{cheapers.length === 0 && (
							<p className='no_products'>Нет товаров cheapers</p>
						)}
					</div>
				</div>
			</section>
			<section className='container'>
				<div className='recs'>
					<img
						width={300}
						height={720}
						src='/discount_45.png'
						alt=''
						className='big_discount'
					/>
					<div className='theme responsive_theme'>
						<h2>Рекомендуем</h2>
						<a href='/category'>
							Посмотреть все <i className='fa-solid fa-arrow-right'></i>
						</a>
					</div>
					<div className='cards main_cards'>
						{recs &&
							recs.map(data => (
								<div className='card' key={data.id}>
									<img src={data.img} alt={data.name} className='product_img' />
									<div className='price'>
										<span className='old_price'>{data.newPrice} сум</span>
										<span className='new_price'>{data.oldPrice} сум</span>
									</div>
									<h3 className='product_name'>{data.name}</h3>
									<div className='product_actions'>
										{renderCartIcon(data.id)}
										{renderLikeIcon(data.id)}
										{renderChooseIcon(data.id)}
									</div>
								</div>
							))}
						{recs.length === 0 && (
							<p className='no_products'>Нет товаров recommended</p>
						)}
					</div>
				</div>
			</section>
			<section className='brands_swiper container main_container'>
				<div className='popular_categories'>
					<div className='theme'>
						<h2>Бренды</h2>
					</div>
					<div className='categories_swiper'>
						<Swiper
							loop={true}
							className='category_swiper'
							allowTouchMove={true}
							slidesPerView={5}
							navigation={false}
							autoplay={true}
							pagination={false}
							modules={[Navigation, Pagination, Autoplay]}
						>
							<SwiperSlide className='brand_swiper_slide'>
								<div className='brand_card'>
									<img src='/category_1.png' alt='Brand 1' />
								</div>
							</SwiperSlide>
							<SwiperSlide className='brand_swiper_slide'>
								<div className='brand_card'>
									<img src='/category_2.png' alt='Brand 2' />
								</div>
							</SwiperSlide>
							<SwiperSlide className='brand_swiper_slide'>
								<div className='brand_card'>
									<img src='/category_3.png' alt='Brand 3' />
								</div>
							</SwiperSlide>
							<SwiperSlide className='brand_swiper_slide'>
								<div className='brand_card'>
									<img src='/category_4.png' alt='Brand 4' />
								</div>
							</SwiperSlide>
							<SwiperSlide className='brand_swiper_slide'>
								<div className='brand_card'>
									<img src='/category_5.png' alt='Brand 5' />
								</div>
							</SwiperSlide>
							<SwiperSlide className='brand_swiper_slide'>
								<div className='brand_card'>
									<img
										className='apple'
										src='https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/732px-Apple_logo_black.svg.png'
										alt='Apple Logo'
									/>
								</div>
							</SwiperSlide>
						</Swiper>
					</div>
				</div>
			</section>
		</main>
	)
}

export default Main
