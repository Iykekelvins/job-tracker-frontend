'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { useSidebarStore } from '@/store/sidebarStore';
import { useLogout } from '@/hooks/useAuthQueries';
import { BarChart3, FileText, Settings, LogOut, X } from 'lucide-react';

import Link from 'next/link';
import { cn } from '@/lib/utils';

const navigation = [
	{ name: 'Dashboard', href: '/dashboard', icon: BarChart3 },
	{ name: 'Applications', href: '/applications', icon: FileText },
	{ name: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
	const pathname = usePathname();
	const router = useRouter();
	const user = useAuthStore((state) => state.user);
	const isOpen = useSidebarStore((state) => state.isOpen);

	const toggleSidebar = useSidebarStore((state) => state.toggleSidebar);

	const { mutate: logout } = useLogout();

	const handleLogout = () => {
		logout(undefined, {
			onSuccess: () => {
				router.push('/auth/login');
			},
		});
	};

	return (
		<aside
			className={cn(
				'max-md:fixed h-full w-64 bg-slate-900 border-r border-slate-800 flex flex-col transition-transform duration-300 ease-in-out relative',
				isOpen ? 'translate-x-0' : 'max-md:-translate-x-full',
			)}>
			<button className='absolute top-6 right-2 md:hidden' onClick={toggleSidebar}>
				<X />
			</button>
			<div className='p-6 border-b border-slate-800'>
				<h1 className='text-2xl font-bold text-white'>JobTracker</h1>
				<p className='text-sm text-slate-400 mt-1'>Track your applications</p>
			</div>

			<nav className='flex-1 px-4 py-6'>
				<ul className='space-y-2'>
					{navigation.map((item) => {
						const Icon = item.icon;
						const isActive =
							pathname === item.href || pathname.startsWith(item.href + '/');
						return (
							<li key={item.href} onClick={toggleSidebar}>
								<Link
									href={item.href}
									className={`flex items-center gap-3 px-4 py-2 rounded-lg transition ${
										isActive
											? 'bg-blue-600 text-white'
											: 'text-slate-300 hover:bg-slate-800'
									}`}>
									<Icon className='w-5 h-5' />
									<span>{item.name}</span>
								</Link>
							</li>
						);
					})}
				</ul>
			</nav>

			<div className='p-4 border-t border-slate-800'>
				{user && (
					<div className='mb-4 p-3 bg-slate-800 rounded-lg'>
						<p className='text-sm text-slate-400'>Signed in as</p>
						<p className='text-white font-medium truncate'>{user.email}</p>
					</div>
				)}
				<button
					onClick={handleLogout}
					className='w-full flex items-center gap-2 px-4 py-2 bg-red-600/10 hover:bg-red-600/20 text-red-400 rounded-lg transition border border-red-600/20'>
					<LogOut className='w-4 h-4' />
					<span className='text-sm font-medium'>Logout</span>
				</button>
			</div>
		</aside>
	);
}
