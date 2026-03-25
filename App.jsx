import {
	createBrowserRouter,
	createRoutesFromElements,
	Route,
	RouterProvider,
} from 'react-router-dom'
import Category from './src/components/Category'
import Category1 from './src/components/category_links/Category1'
import Category10 from './src/components/category_links/Category10'
import Category2 from './src/components/category_links/Category2'
import Category3 from './src/components/category_links/Category3'
import Category4 from './src/components/category_links/Category4'
import Category5 from './src/components/category_links/Category5'
import Category6 from './src/components/category_links/Category6'
import Category7 from './src/components/category_links/Category7'
import Category8 from './src/components/category_links/Category8'
import Category9 from './src/components/category_links/Category9'
import Main from './src/components/Main'
import SignUp from './src/components/SignUp'
import FilterBy from "./src/components/FilterBy"
import UserPage from './src/components/userPage'
import UserPersonalDatas from './src/components/userPersonalDatas'
import { AuthProvider } from './src/context/AuthContext'
import HomeLayout from './src/layout/HomeLayout'
import AllProducts from "./src/components/AllProducts.jsx"
import './src/index.css'
function App() {
	const routes = createBrowserRouter(
		createRoutesFromElements(
			<Route path='/' element={<HomeLayout />}>
				<Route index element={<Main />} />
				<Route path='category' element={<Category />}>
					<Route index element={<Category3 />} />
					<Route path='phones' element={<Category1 />} />
					<Route path='laptops' element={<Category2 />} />
					<Route path='wifi' element={<Category3 />} />
					<Route path='securitycams' element={<Category4 />} />
					<Route path='computers' element={<Category5 />} />
					<Route path='for-office' element={<Category6 />} />
					<Route path='accesories' element={<Category7 />} />
					<Route path='for-home' element={<Category8 />} />
					<Route path='for-pc' element={<Category9 />} />
					<Route path='ip-phones' element={<Category10 />} />
				</Route>
				<Route path='sign-up' element={<SignUp />} />
				<Route path='user-page' element={<UserPage />}>
					<Route index element={<UserPersonalDatas />} />
				</Route>
				<Route path="filter" element={<FilterBy/>} >
				<Route index element={<AllProducts/>}/>
				</Route>
			</Route>
		)
	)
	return (
		<AuthProvider>
			<RouterProvider router={routes} />
		</AuthProvider>
	)
}

export default App
