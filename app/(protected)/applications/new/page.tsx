'use client';

import { useRouter } from 'next/navigation';
import { ApplicationForm } from '@/components/applications/ApplicationForm';
import { useCreateApplication } from '@/hooks/useApplicationQueries';
import { MenuIcon } from 'lucide-react';
import { useSidebarStore } from '@/store/sidebarStore';

export default function NewApplicationPage() {
	const router = useRouter();
	const { mutate: createApplication, isPending } = useCreateApplication();
	const toggleSidebar = useSidebarStore((state) => state.toggleSidebar);

	const handleSubmit = async (data: any) => {
		createApplication(data, {
			onSuccess: () => {
				router.push('/applications');
			},
		});
	};

	return (
		<div className='flex-1 flex flex-col'>
			{/* Header */}
			<div className='bg-slate-900 border-b border-slate-800 px-8 py-6'>
				<h1 className='text-3xl font-bold text-white mb-2 flex items-center gap-2'>
					<button className='md:hidden' onClick={toggleSidebar}>
						<MenuIcon />
					</button>
					New Application
				</h1>
				<p className='text-slate-400'>Track a new job application</p>
			</div>

			{/* Content */}
			<div className='flex-1 overflow-auto p-8'>
				<div className='max-w-2xl mx-auto'>
					<ApplicationForm onSubmit={handleSubmit} isLoading={isPending} />
				</div>
			</div>
		</div>
	);
}
