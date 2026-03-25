import React, { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import '../styles/userPage.css'
function UserPersonalDatas() {
	const { currentUser } = useOutletContext()
	const [showAddressEdit, setShowAddressEdit] = useState(false)
	return (
		<div className='flex-1 userPersonal-wrapper'>
			<div className='userPersonalData-card'>
				<div className='info-change'>
					<div className='info-icon'>
						<i className='fa-solid fa-user userPage-icon'></i>
						Личные данные
					</div>
					<button className='btn changeBtn'>Изменит</button>
				</div>
				<div className='userPersonalData-card-content'>
					<span className='mainTextContent'>
						{currentUser?.displayName ?? 'нет информации'}
					</span>
					<span className='mainTextContent flex'>
						Email: 
						<span className='mainTextContent'>{currentUser ?.email ?? 'нет информации'}</span>
					</span>
					<span className='secondaryTextContent'>
						Телефон: {currentUser?.phoneNumber ?? 'неопределенный'}
					</span>
				</div>
			</div>
			<div className='userPersonalData-card'>
				<div className='info-change'>
					<div className='info-icon'>
						<i className='fa-regular fa-envelope userPage-icon'></i>
						Уведомления
					</div>
				</div>
				<div className='userPersonalData-card-content'>
					<span className='mainTextContent'>
						Получать информацию об акциях и скидках
					</span>
					<span className='secondaryTextContent'>
						<input
							type='radio'
							name='notification'
							value='sms'
							defaultChecked
							style={{ accentColor: 'red' }}
						/>{' '}
						По SMS
					</span>
					<span className='secondaryTextContent'>
						<input
							type='radio'
							name='notification'
							value='email'
							style={{ accentColor: 'red' }}
						/>{' '}
						По Email
					</span>
				</div>
			</div>
			<div className='userPersonalData-card'>
				<div className='info-change'>
					<div className='info-icon'>
						<i className='fa-regular fa-credit-card userPage-icon'></i>
						Моя карта
					</div>
				</div>
				<div className='userPersonalData-card-content'>
					<span className='mainTextContent'>информация о кредитной карте</span>
					<span className='secondaryTextContent'>нет информации</span>
				</div>
			</div>
			<div className='userPersonalData-card'>
				<div className='info-change'>
					<div className='info-icon'>
						<i className='fa-solid fa-truck userPage-icon'></i>
						Адрес доставки
					</div>
					{!showAddressEdit && (
						<button
							type='button'
							className='btn changeBtn'
							onClick={() => setShowAddressEdit(true)}
						>
							Изменит
						</button>
					)}
				</div>
				<form className='userPersonalData-card-content'>
					<input
						type='text'
						placeholder='Улица'
						defaultValue={currentUser?.homeLocation?.street || ''}
						disabled={!showAddressEdit}
					/>
					<div className='flex'>
						<input
							type='number'
							placeholder='Дом'
							defaultValue={currentUser?.homeLocation?.house ?? ''}
							disabled={!showAddressEdit}
						/>
						<input
							type='number'
							placeholder='Квартира'
							defaultValue={currentUser?.homeLocation?.apartment ?? ''}
							disabled={!showAddressEdit}
						/>
					</div>
					<div className='flex orOther'>
						<input
							type='checkbox'
							defaultChecked={Boolean(currentUser?.homeLocation?.isDefault)}
							disabled={!showAddressEdit}
						/>
						Адрес по умолчанию
					</div>
					{showAddressEdit && (
						<div className='flex changerBtns'>
							<button
								type='button'
								className='btn'
								onClick={() => setShowAddressEdit(false)}
							>
								Сахранит
							</button>
							<button
								type='button'
								className='btn changeBtn'
								onClick={() => setShowAddressEdit(false)}
							>
								Отмена
							</button>
						</div>
					)}
				</form>
			</div>
		</div>
	)
}

export default UserPersonalDatas
