import { Outlet, Link, useLocation } from 'react-router-dom';
import { __ } from '@wordpress/i18n';

import Header from '../../../../bpl-tools/Admin/Header';
import BFCMBanner from './BFCMBanner/BFCMBanner';

const navigation = [
	{ name: __( 'Welcome', 'smart-modal' ), href: '/welcome' },
	{ name: __( 'Demos', 'smart-modal' ), href: '/demos' },
	{ name: __( 'Pricing', 'smart-modal' ), href: '/pricing' },
	{ name: __( 'Feature Comparison', 'smart-modal' ), href: '/feature-comparison' },
	{ name: __( 'Our Plugins', 'smart-modal' ), href: '/our-plugins' },
];

const Layout = (props) => {
	const { isPremium } = props;

	const location = useLocation();

	return <div className='bPlDashboard'>
		<BFCMBanner {...props} />
		<Header {...props}>
			<nav className='bPlDashboardNav'>
				{navigation
					?.filter(item => !isPremium || !['/pricing', '/feature-comparison'].includes(item.href)) // Hide upsell links for premium users
					?.map((item, index) => <Link
						key={index}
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
