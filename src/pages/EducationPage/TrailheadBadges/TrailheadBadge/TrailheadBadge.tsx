import React from 'react';

import { ExternalLink } from '~components/ExternalLink/ExternalLink';
import { Tooltip } from '~components/Tooltip/Tooltip';

import {
	TRAILHEAD_BADGE_IMAGE_BASE_URL,
	TRAILHEAD_MODULE_BASE_URL,
} from '../../EducationPage.const';
import { TrailheadBadgeData } from '../TrailheadBadges.data';

import styles from './TrailheadBadge.module.scss';

export const TrailheadBadge = ({ badge }: TrailheadBadgeProps) => {
	const { description, imageId, moduleId, title } = badge;
	const descriptionId = `${moduleId}-description`;
	const href = `${TRAILHEAD_MODULE_BASE_URL}/${moduleId}`;
	const image = `${TRAILHEAD_BADGE_IMAGE_BASE_URL}/${moduleId}/${imageId}_badge.png`;

	return (
		<li className={styles.badge}>
			<Tooltip
				className={styles.tooltipAnchor}
				hideOnNarrow
				id={descriptionId}
				multiline
				text={description}
			>
				<ExternalLink
					aria-describedby={descriptionId}
					className={styles.badgeLink}
					href={href}
					title={title}
				>
					<img
						alt={`${title} Trailhead Badge`}
						className={styles.badgeImage}
						src={image}
					/>
					<span className={styles.badgeTitle}>{title}</span>
				</ExternalLink>
			</Tooltip>
		</li>
	);
};

type TrailheadBadgeProps = {
	badge: TrailheadBadgeData;
};
