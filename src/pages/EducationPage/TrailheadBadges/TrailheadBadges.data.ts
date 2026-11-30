export type TrailheadBadgeData = {
	description: string;
	imageId: string;
	moduleId: string;
	title: string;
};

export const TRAILHEAD_BADGES: TrailheadBadgeData[] = [
	{
		title: 'Autonomous Agents',
		description:
			'Discover the transformative power and business impact of autonomous agents.',
		imageId: '7793dbff272196ce1557fcbc4fa92dc2',
		moduleId: 'autonomous-agents',
	},
	{
		title: 'Data + AI + CRM: Quick Look',
		description:
			'Discover how Data + AI + CRM work together to supercharge your business.',
		imageId: 'ebc6c955b827ef759654b8b4f4a850cc',
		moduleId: 'ai-data-crm-quick-look',
	},
	{
		title: 'Data Fundamentals for AI',
		description:
			'Learn the importance of data and ethics to prep for the AI innovations shaping our future.',
		imageId: '9662ea5221f0f2aa3f4fe68df5935d9a',
		moduleId: 'data-fundamentals-for-ai',
	},
	{
		title: 'Generative AI Basics',
		description:
			'Discover the capabilities of generative AI and the technology that powers it.',
		imageId: '0248fd867bc9e6f03b0562e4e43f2595',
		moduleId: 'generative-ai-basics',
	},
	{
		title: 'Generative AI for Images',
		description:
			'Learn techniques to create high-quality images with artificial intelligence.',
		imageId: 'dd562bf44f4be448b29e5ac8393b20d8',
		moduleId: 'image-generation-and-diffusion-models',
	},
];
