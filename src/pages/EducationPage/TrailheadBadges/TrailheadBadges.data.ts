export type TrailheadBadge = {
	description: string;
	href: string;
	image: string;
	itemKey: string;
	title: string;
};

export const TRAILHEAD_BADGES: TrailheadBadge[] = [
	{
		title: 'Autonomous Agents',
		itemKey: 'autonomous-agents',
		description:
			'Discover the transformative power and business impact of autonomous agents.',
		href: 'https://trailhead.salesforce.com/content/learn/modules/autonomous-agents',
		image:
			'https://res.cloudinary.com/hy4kyit2a/f_auto/fl_lossy/q_70/learn/modules/autonomous-agents/7793dbff272196ce1557fcbc4fa92dc2_badge.png',
	},
	{
		title: 'Data + AI + CRM: Quick Look',
		itemKey: 'ai-data-crm-quick-look',
		description:
			'Discover how Data + AI + CRM work together to supercharge your business.',
		href: 'https://trailhead.salesforce.com/content/learn/modules/ai-data-crm-quick-look',
		image:
			'https://res.cloudinary.com/hy4kyit2a/f_auto/fl_lossy/q_70/learn/modules/ai-data-crm-quick-look/ebc6c955b827ef759654b8b4f4a850cc_badge.png',
	},
	{
		title: 'Data Fundamentals for AI',
		itemKey: 'data-fundamentals-for-ai',
		description:
			'Learn the importance of data and ethics to prep for the AI innovations shaping our future.',
		href: 'https://trailhead.salesforce.com/content/learn/modules/data-fundamentals-for-ai',
		image:
			'https://res.cloudinary.com/hy4kyit2a/f_auto/fl_lossy/q_70/learn/modules/data-fundamentals-for-ai/9662ea5221f0f2aa3f4fe68df5935d9a_badge.png',
	},
	{
		title: 'Generative AI Basics',
		itemKey: 'generative-ai-basics',
		description:
			'Discover the capabilities of generative AI and the technology that powers it.',
		href: 'https://trailhead.salesforce.com/content/learn/modules/generative-ai-basics',
		image:
			'https://res.cloudinary.com/hy4kyit2a/f_auto/fl_lossy/q_70/learn/modules/generative-ai-basics/0248fd867bc9e6f03b0562e4e43f2595_badge.png',
	},
	{
		title: 'Generative AI for Images',
		itemKey: 'image-generation-and-diffusion-models',
		description:
			'Learn techniques to create high-quality images with artificial intelligence.',
		href: 'https://trailhead.salesforce.com/content/learn/modules/image-generation-and-diffusion-models',
		image:
			'https://res.cloudinary.com/hy4kyit2a/f_auto/fl_lossy/q_70/learn/modules/image-generation-and-diffusion-models/dd562bf44f4be448b29e5ac8393b20d8_badge.png',
	},
];
