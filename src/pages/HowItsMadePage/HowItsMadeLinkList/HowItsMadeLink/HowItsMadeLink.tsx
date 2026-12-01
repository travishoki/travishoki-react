import React from 'react';

import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import classNames from 'classnames';

import { ExternalLink } from '~components/ExternalLink/ExternalLink';

import { HowItsMadeLink as HowItsMadeLinkType } from '../HowItsMadeLinkList.data';

import styles from './HowItsMadeLink.module.scss';

type Props = Omit<HowItsMadeLinkType, 'itemKey'>;

// A FontAwesome icon is a plain object; our own SVG icons are components.
const isFontAwesomeIcon = (icon: Props['icon']): icon is IconDefinition =>
	typeof icon !== 'function';

export const HowItsMadeLink = ({ description, href, icon, label }: Props) => (
	<ExternalLink
		className={classNames('center', styles.howItsMadeLink)}
		href={href}
	>
		{isFontAwesomeIcon(icon) ? (
			<FontAwesomeIcon icon={icon} />
		) : (
			React.createElement(icon, { color: 'currentColor' })
		)}
		<p className={styles.label}>{label}</p>
		<p className={styles.description}>{description}</p>
	</ExternalLink>
);
