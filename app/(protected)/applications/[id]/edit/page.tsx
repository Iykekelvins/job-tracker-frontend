'use client';

import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { ApplicationForm } from '@/components/applications/ApplicationForm';
import { useApplication, useUpdateApplication } from '@/hooks/useApplicationQueries';
import { useSidebarStore } from '@/store/sidebarStore';
import { MenuIcon } from 'lucide-react';

export default function EditApplicationPage() {
	const router = useRouter();
	const params = useParams();
	const id = params.id as string;
	const { data: application, isLoading } = useApplication(id);
	const { mutate: updateApplication, isPending } = useUpdateApplication();
	const toggleSidebar = useSidebarStore((state) => state.toggleSidebar);

	const handleSubmit = async (data: any) => {
		updateApplication(
			{ id, data },
			{
				onSuccess: () => {
					router.push(`/applications/${id}`);
				},
			},
		);
	};

	if (isLoading) {
		return (
			<div className='flex-1 flex items-center justify-center'>
				<p className='text-slate-400'>Loading...</p>
			</div>
		);
	}

	if (!application) {
		return (
			<div className='flex-1 flex flex-col'>
				<div className='bg-slate-900 border-b border-slate-800 px-8 py-6'>
					<h1 className='text-3xl font-bold text-white'>Application Not Found</h1>
				</div>
				<div className='flex-1 flex items-center justify-center'>
					<Link href='/applications' className='text-blue-400 hover:text-blue-300'>
						Back to Applications
					</Link>
				</div>
			</div>
		);
	}

	return (
		<div className='flex-1 flex flex-col'>
			{/* Header */}
			<div className='bg-slate-900 border-b border-slate-800 px-8 py-6'>
				<h1 className='text-3xl font-bold text-white mb-2 flex items-center gap-2'>
					<button className='md:hidden' onClick={toggleSidebar}>
						<MenuIcon />
					</button>
					Edit Application
				</h1>
				<p className='text-slate-400'>
					{application.company} - {application.position}
				</p>
			</div>

			{/* Content */}
			<div className='flex-1 overflow-auto p-8'>
				<div className='max-w-2xl'>
					<ApplicationForm
						initialData={application}
						onSubmit={handleSubmit}
						isLoading={isPending}
					/>
				</div>
			</div>
		</div>
	);
}
