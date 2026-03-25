import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { authUsers } from '../../firebase/config.js'
import { useAuth } from '../context/useAuth'
import '../index.css'
import '../styles/SignLogin.css'
import facebookImg from '/logo_images/facebook.svg'
import googleImg from '/logo_images/google.svg'

function SignUp() {
	const navigate = useNavigate()
	const { currentUser } = useAuth()

	useEffect(() => {
		if (currentUser) {
			navigate('/')
		}
	}, [currentUser, navigate])
	const handleGoogleLogin = async () => {
		try {
			const provider = new GoogleAuthProvider()
			const result = await signInWithPopup(authUsers, provider)
			const user = result.user
			console.log(user)
			// Redirect to user page after successful login
			navigate('/user-page')
			alert(`hello ${user.displayName}`)
		} catch (error) {
			console.error('Google login error:', error)
		}
	}
	return (
		<div className='signUpBackdrop'>
			<div className='container signUp-container'>
				<div className='signUp-wrapper'>
					<h1 className='signUp-title'>Create an account</h1>
					<div className='signWays-wrapper flex between'>
						<button onClick={() => handleGoogleLogin()} className='btn'>
							<img width={20} height={20} src={googleImg} alt='Google logo' />
							Google
						</button>
						<button className='btn'>
							<img
								width={20}
								height={20}
								src={facebookImg}
								alt='Facebook logo'
							/>
							Facebook
						</button>
					</div>
					<h2 className='crosser'>or</h2>
					<form>
						<label>
							<span className='input-title'>Email</span>
							<input type='text' />
						</label>
						<label>
							<div className='flex between'>
								<span className='input-title'>Password</span>
								<a href='#'>Forgot？</a>
							</div>
							<input type='text' placeholder='Enter your password' />
						</label>
						<button className='btn signUp-btn'>Create account</button>
					</form>
					<h3>
						Already have an account ? <a href='#'>Log in</a>
					</h3>
				</div>
			</div>
		</div>
	)
}

export default SignUp
