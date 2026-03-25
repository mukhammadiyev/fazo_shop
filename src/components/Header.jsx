import '../styles/Header.css'
// SWIPER
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

// IMAGES
import heroImg from '/hero_img.png'

const slides = Array(6).fill(heroImg)

function Header() {
	return (
		<header>
			<div className='container  header_container'>
				<Swiper
					className='header_swiper'
					loop
					allowTouchMove
					slidesPerView={1}
					navigation
					autoplay
					pagination={{ clickable: true }}
					modules={[Navigation, Pagination, Autoplay]}
				>
					{slides.map((img, idx) => (
						<SwiperSlide key={idx}>
							<img
								src={img}
								width={1520}
								height={400}
								alt={`Hero slide ${idx + 1}`}
							/>
						</SwiperSlide>
					))}
				</Swiper>
				<div className='container'>
					<button className='categories_btn btn'>
						<i className='fa-solid fa-bars'></i>
						Категории
					</button>
				</div>
			</div>
		</header>
	)
}

export default Header
