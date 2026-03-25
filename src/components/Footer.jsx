import '../styles/Footer.css'
import footerLogo from '/footer_logo.svg'

const linkGroups = [
	{
		title: 'Категории',
		links: [
			'Ноутбуки',
			'Игровые кресла',
			'Телефоны',
			'Моноблоки',
			'Модули памяти',
		],
	},
	{
		title: 'Общее',
		links: [
			'Новости',
			'О нас',
			'Наши магазины',
			'Политика конфиденциальности',
			'Правила программы лояльности',
			'Контакты',
		],
	},
	{
		title: 'Покупателям',
		links: [
			'Покупка в рассрочку',
			'Доставка и оплата',
			'Правила покупок с cashback',
			'Возврат / Обмен',
			'Правила пользования купонами',
		],
	},
]

function Footer() {
	return (
		<footer>
			<div className='container footer_container'>
				<div className='logo_socials'>
					<img className='footer_logo' src={footerLogo} alt='Fazo Shop Logo' />
					<p>График работы колл-центра Понедельник - Суббота: 9:00–18:00</p>
					<a href='tel:+998712059393'>
						Колл-центр:
						<br /> + 998 (71) 205-93-93
					</a>
					<div className='socials desktop_social'>
						<i className='fa-brands fa-telegram'></i>
						<i className='fa-brands fa-instagram'></i>
						<i className='fa-brands fa-facebook'></i>
						<i className='fa-brands fa-youtube'></i>
					</div>
				</div>
				<nav className='footer_links' aria-label='Footer navigation'>
					{linkGroups.map(group => (
						<ul key={group.title}>
							<li>
								<h3>{group.title}</h3>
							</li>
							{group.links.map(link => (
								<li key={link}>
									<span>{link}</span>
								</li>
							))}
						</ul>
					))}
				</nav>
				<div className='socials mobile_social'>
					<i className='fa-brands fa-telegram'></i>
					<i className='fa-brands fa-instagram'></i>
					<i className='fa-brands fa-facebook'></i>
					<i className='fa-brands fa-youtube'></i>
				</div>
			</div>
		</footer>
	)
}

export default Footer
