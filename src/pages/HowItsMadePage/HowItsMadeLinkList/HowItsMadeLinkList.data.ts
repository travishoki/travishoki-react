import { FunctionComponent } from 'react';

import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faBook, faBoxOpen } from '@fortawesome/free-solid-svg-icons';

import { SvgIconClaude } from '~svg/SvgIconClaude';
import { SvgIconProps } from '~svg/const';

export type HowItsMadeLink = {
	description: string;
	href: string;
	// Either a FontAwesome icon or one of the repo's own SVG components. The
	// SVG ones render at 1em, so both size from the same CSS font-size rule.
	icon: FunctionComponent<SvgIconProps> | IconDefinition;
	itemKey: string;
	label: string;
};

export const HOW_ITS_MADE_LINKS: HowItsMadeLink[] = [
	{
		itemKey: 'github',
		description: 'Source Code',
		href: 'https://github.com/travishoki/travishoki-react',
		icon: faGithub,
		label: 'Github',
	},
	{
		itemKey: 'package-json',
		description: 'Dependencies',
		href: 'https://github.com/travishoki/travishoki-react/blob/master/package.json',
		icon: faBoxOpen,
		label: 'package.json',
	},
	{
		itemKey: 'claude-md',
		description: 'AI Instructions',
		href: 'https://github.com/travishoki/travishoki-react/blob/master/CLAUDE.md',
		icon: SvgIconClaude,
		label: 'CLAUDE.md',
	},
	{
		itemKey: 'component-library',
		description: 'Component Library',
		href: 'https://travishoki.com/storybook-static',
		icon: faBook,
		label: 'Storybook',
	},
];
