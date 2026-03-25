function Category3() {
	return (
		<div className='flex between flex-1'>
			<ul className='categories--links'>
				<li className='category--title'>
					<h2 className='categories--title'>Сетевое оборудование</h2>
				</li>
				<li className='categories--item'>
					<a href='#' className='categories--link'>
						TP-Link Archer AX6000
					</a>
				</li>
				<li className='categories--item'>
					<a href='#' className='categories--link'>
						ASUS RT-AX88U
					</a>
				</li>
				<li className='categories--item'>
					<a href='#' className='categories--link'>
						MikroTik hAP ac³
					</a>
				</li>
				<li className='categories--item'>
					<a href='#' className='categories--link'>
						Ubiquiti UniFi Dream Machine
					</a>
				</li>
				<li className='categories--item'>
					<a href='#' className='categories--link'>
						D-Link DIR-X5460
					</a>
				</li>
				<li className='categories--item'>
					<a href='#' className='categories--link'>
						Netgear Nighthawk AX12
					</a>
				</li>
				<li className='categories--item'>
					<a href='#' className='categories--link'>
						Cisco Business 110 Switch
					</a>
				</li>
				<li className='categories--item'>
					<a href='#' className='categories--link'>
						Tenda AC23 Dual-Band Router
					</a>
				</li>
				<li className='categories--item'>
					<a href='#' className='categories--link'>
						Keenetic Giga (KN-1010)
					</a>
				</li>
			</ul>
			<img
				src='/public/category-link-images/s24-image.png'
				alt='Сетевое оборудование'
				className='category-image'
				width={480}
				height={450}
			/>
		</div>
	)
}

export default Category3
