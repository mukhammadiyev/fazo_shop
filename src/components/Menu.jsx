import '../styles/Menu.css'
import navbarLogo from '/navbar_logo.svg'

function Menu({ setMenu }) {
	return (
		<div className='menu_backdrop'>
			<div className='menu_modal'>
				<img src={navbarLogo} className='menu_logo' alt='Fazo Shop Logo' />
				<i
					onClick={() => setMenu(false)}
					className='close_menu fa-solid fa-close'
				></i>
				<div className='menu_login_register'>
					<button>
						<div className='user_image'>
							<img src='/logo_images/user.png' alt='User Icon' />
						</div>
						Войти
					</button>
					<div className='border_land'></div>
					<button>Регистрация</button>
				</div>
				<ul className='menu_links'>
					<li>
						<img src='/logo_images/book_a.png' alt='Store Icon' />
						<span>Наши магазины</span>
					</li>
					<li>
						<img src='/logo_images/b2b.png' alt='B2B Icon' />
						<span>B2B продажи</span>
					</li>
					<li>
						<img src='/logo_images/like_money.png' alt='Installment Icon' />
						<span>Покупка в рассрочку</span>
					</li>
					<li>
						<img src='/logo_images/wallet.png' alt='Payment Icon' />
						<span>Способы оплаты</span>
					</li>
					<li>
						<img src='/logo_images/shield.png' alt='Warranty Icon' />
						<span>Гарантия на товары</span>
					</li>
				</ul>
				<div className='change_lang'>
					<button>Рус</button>
					<button>Узб</button>
				</div>
				<a href='tel:+998951235588' className='menu_tel'>
					<i className='fa-solid fa-phone'></i> +998 95 123 55 88
				</a>
			</div>
		</div>
	)
}

export default Menu
