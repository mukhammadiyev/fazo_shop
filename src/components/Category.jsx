import { useEffect } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import earphonesLogo from '../../public/logo_images/earphones.svg'
import forHomeLogo from '../../public/logo_images/for_home.svg'
import forOfficeLogo from '../../public/logo_images/for_office.svg'
import forPcLogo from '../../public/logo_images/for_pc.svg'
import laptopLogo from '../../public/logo_images/laptop.svg'
import pcLogo from '../../public/logo_images/pc.svg'
import phoneLogo from '../../public/logo_images/phone.svg'
import phoneVoiceLogo from '../../public/logo_images/phone_voice.svg'
import cameraLogo from '../../public/logo_images/security.svg'
import wifiLogo from '../../public/logo_images/wifi.svg'
import '../styles/Category.css'

function Category() {
	const location = useLocation()
	const isVisible =
		location.pathname.startsWith('/category') ||
		location.pathname.startsWith('/categories')

	useEffect(() => {
		if (isVisible) {
			document.body.style.overflow = 'hidden'
		} else {
			document.body.style.overflow = ''
		}
		return () => {
			document.body.style.overflow = ''
		}
	}, [isVisible])

	if (!isVisible) return null
	return (
		<div className='categories-backdrop show-flex'>
			<div className='categories--bg'>
				<div className='categories--container container'>
					<nav>
						<ul className='categories--links'>
							<li>
								<NavLink className={'categories--item'} to={'/category/phones'}>
									<p className='categories--link'>
										<img src={phoneLogo} width={26} alt='Телефоны, планшеты' />
										Телефоны, планшеты
									</p>
									<i className='fa-solid fa-angle-right'></i>
								</NavLink>
							</li>
							<li>
								<NavLink
									className={'categories--item'}
									to={'/category/laptops'}
								>
									<p className='categories--link'>
										<img src={laptopLogo} width={26} alt='Ноутбуки' />
										Ноутбуки
									</p>
									<i className='fa-solid fa-angle-right'></i>
								</NavLink>
							</li>
							<li>
								<NavLink className={'categories--item'} to={'/category/wifi'}>
									<p className='categories--link'>
										<img src={wifiLogo} width={26} alt='Сетевое оборудование' />
										Сетевое оборудование
									</p>
									<i className='fa-solid fa-angle-right'></i>
								</NavLink>
							</li>
							<li>
								<NavLink
									className={'categories--item'}
									to={'/category/securitycams'}
								>
									<p className='categories--link'>
										<img src={cameraLogo} width={26} alt='Видеонаблюдение' />
										Видеонаблюдение
									</p>
									<i className='fa-solid fa-angle-right'></i>
								</NavLink>
							</li>
							<li>
								<NavLink
									className={'categories--item'}
									to={'/category/computers'}
								>
									<p className='categories--link'>
										<img src={pcLogo} width={26} alt='Компьютеры' />
										Компьютеры
									</p>
									<i className='fa-solid fa-angle-right'></i>
								</NavLink>
							</li>
							<li>
								<NavLink
									className={'categories--item'}
									to={'/category/for-office'}
								>
									<p className='categories--link'>
										<img
											src={forOfficeLogo}
											width={26}
											alt='Техника для офиса'
										/>
										Техника для офиса
									</p>
									<i className='fa-solid fa-angle-right'></i>
								</NavLink>
							</li>
							<li>
								<NavLink
									className={'categories--item'}
									to={'/category/accesories'}
								>
									<p className='categories--link'>
										<img src={earphonesLogo} width={26} alt='Аксессуары' />
										Аксессуары
									</p>
									<i className='fa-solid fa-angle-right'></i>
								</NavLink>
							</li>
							<li>
								<NavLink
									className={'categories--item'}
									to={'/category/for-home'}
								>
									<p className='categories--link'>
										<img src={forHomeLogo} width={26} alt='Товары для дома' />
										Товары для дома
									</p>
									<i className='fa-solid fa-angle-right'></i>
								</NavLink>
							</li>
							<li>
								<NavLink className={'categories--item'} to={'/category/for-pc'}>
									<p className='categories--link'>
										<img
											src={forPcLogo}
											width={26}
											alt='Периферийные устройства'
										/>
										Периферийные устройства
									</p>
									<i className='fa-solid fa-angle-right'></i>
								</NavLink>
							</li>
							<li>
								<NavLink
									className={'categories--item'}
									to={'/category/ip-phones'}
								>
									<p className='categories--link'>
										<img src={phoneVoiceLogo} width={26} alt='IP Телефония' />
										IP Телефония
									</p>
									<i className='fa-solid fa-angle-right'></i>
								</NavLink>
							</li>
						</ul>
					</nav>
					<Outlet />
				</div>
			</div>
		</div>
	)
}

export default Category
