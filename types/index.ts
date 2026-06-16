export type ApplicationStatus =
	| 'applied'
	| 'interviewing'
	| 'offer'
	| 'rejected'
	| 'withdrawn';

export interface User {
	id: string;
	email: string;
	name?: string;
	createdAt: string;
}

export interface JobApplication {
	id: string;
	userId: string;
	company: string;
	position: string;
	jobUrl?: string;
	applicationDate: string;
	status: ApplicationStatus;
	salary?: string;
	notes?: string;
	interviewDates?: string[];
	createdAt: string;
	updatedAt: string;
}

export interface AuthResponse {
	token: string;
	user: User;
}

export interface ApiError {
	message?: string;
	error?: string;
	status?: number;
}
