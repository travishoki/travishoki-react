import React from 'react';

import { ExternalLink } from '~components/ExternalLink/ExternalLink';

import { TrailheadBadge } from './TrailheadBadge/TrailheadBadge';
import { TRAILHEAD_BADGES } from './TrailheadBadges.data';
import { TRAILBLAZER_PROFILE_URL } from '../EducationPage.const';
import { SalesforceIcon } from '../SalesforceIcon/SalesforceIcon';

import styles from './TrailheadBadges.module.scss';

export const TrailheadBadges = () => (
	<section className="primary-four">
		<div className="boxed-xl">
			<h2 className={styles.heading}>
				<SalesforceIcon />
				Completed Salesforce&apos;s Trailhead Badges
			</h2>
			<p className={styles.dates}>Mar - July 2024</p>
			<ul className={styles.badgeList}>
				{TRAILHEAD_BADGES.map((badge) => (
					<TrailheadBadge key={badge.moduleId} badge={badge} />
				))}
			</ul>
			<p className={styles.seeMore}>
				<ExternalLink href={TRAILBLAZER_PROFILE_URL} title="Trailblazer">
					View Travis&apos; Full Trailblazer Account
				</ExternalLink>
			</p>
		</div>
	</section>
);
