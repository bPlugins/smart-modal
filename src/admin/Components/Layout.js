import { Outlet, Link, useLocation } from 'react-router-dom';
import { __ } from '@wordpress/i18n';

import Header from '../../../../bpl-tools/Admin/Header';

// A function, so the names are translated when the dashboard renders.
const navigation = () => [
	{ name: __('Welcome', 'smart-modal'), href: '/welcome' },
	{ name: __('Settings', 'smart-modal'), href: '/settings' },
	{ name: __('Pricing', 'smart-modal'), href: '/pricing' },
	{ name: __('Feature Comparison', 'smart-modal'), href: '/feature-comparison' },
];

const Layout = (props) => {
	const location = useLocation();

	return <div className='bPlDashboard'>
		<Header {...props}>
			<nav className='bPlDashboardNav'>
				{navigation().map(item => <Link
					key={item.href}
					to={item.href}
					className={`navLink ${location.pathname === item.href ? 'active' : ''}`}
				>
					{item.name}
				</Link>)}
			</nav>
		</Header>

		<main className='bPlDashboardMain'>
			<Outlet />
		</main>
	</div>;
};
export default Layout;
