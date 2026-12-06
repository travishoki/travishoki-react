export type ClaudeAcademyBadgeData = {
	badgeId: string;
	courseId: string;
	title: string;
};

// `badgeId` names both files in `public/certificates/`: `<badgeId>.png` is the
// badge art and `<badgeId>.pdf` is the certificate. `courseId` is appended to
// the Claude Academy course base URL.
export const CLAUDE_ACADEMY_BADGES: ClaudeAcademyBadgeData[] = [
	{
		title: 'Claude 101',
		badgeId: 'claude-academy-badge-claude-101',
		courseId: 'claude-101',
	},
	{
		title: 'Claude Code 101',
		badgeId: 'claude-academy-badge-claude-code-101',
		courseId: 'claude-code-101',
	},
	{
		title: 'Claude Code in Action',
		badgeId: 'claude-academy-badge-claude-code-in-action',
		courseId: 'claude-code-in-action',
	},
];
