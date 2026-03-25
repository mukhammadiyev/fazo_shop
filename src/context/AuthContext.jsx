import { onAuthStateChanged } from 'firebase/auth'
import React, { useEffect, useState } from 'react'
import { authUsers } from '../../firebase/config.js'
import { AuthContext } from './useAuth'

export function AuthProvider({ children }) {
	const [currentUser, setCurrentUser] = useState(null)
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		const unsubscribe = onAuthStateChanged(authUsers, user => {
			setCurrentUser(user)
			setLoading(false)
		})

		return unsubscribe
	}, [])

	const value = {
		currentUser,
		loading,
	}

	return (
		<AuthContext.Provider value={value}>
			{!loading && children}
		</AuthContext.Provider>
	)
}
