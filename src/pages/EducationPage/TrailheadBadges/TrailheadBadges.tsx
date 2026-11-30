import React from 'react';

import { ExternalLink } from '~components/ExternalLink/ExternalLink';

import { TRAILHEAD_BADGES } from './TrailheadBadges.data';
import { TRAILBLAZER_PROFILE_URL } from '../EducationPage.const';

import styles from './TrailheadBadges.module.scss';

export const TrailheadBadges = () => (
	<section className="primary-four">
		<div className="boxed-xl">
			<h2>Completed Salesforce&apos;s Trailhead Badges</h2>
			<ul className={styles.badgeList}>
				{TRAILHEAD_BADGES.map(
					({ description, href, image, itemKey, title }) => (
						<li key={itemKey} className={styles.badge}>
							<ExternalLink
								aria-describedby={`${itemKey}-description`}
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
							<span
								className={styles.popover}
								id={`${itemKey}-description`}
								role="tooltip"
							>
								{description}
							</span>
						</li>
					),
				)}
			</ul>
			<p className={styles.seeMore}>
				<ExternalLink href={TRAILBLAZER_PROFILE_URL} title="Trailblazer">
					See More
				</ExternalLink>
			</p>
		</div>
	</section>
);
