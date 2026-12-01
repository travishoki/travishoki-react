import React from 'react';

import { ExternalLink } from '~components/ExternalLink/ExternalLink';
import { SvgIconPdf } from '~svg/SvgIconPdf';

import { CLAUDE_ACADEMY_BADGES } from './ClaudeAcademy.data';
import { AnthropicIcon } from '../AnthropicIcon/AnthropicIcon';
import {
	CERTIFICATE_BASE_PATH,
	CLAUDE_ACADEMY_COURSE_BASE_URL,
} from '../EducationPage.const';

import styles from './ClaudeAcademy.module.scss';

export const ClaudeAcademy = () => (
	<section className="primary-four">
		<div className="boxed-xl">
			<h2 className={styles.heading}>
				<AnthropicIcon />
				Completed Anthropic&apos;s Claude Academy Badges
			</h2>
			<p className={styles.dates}>Dec 2026</p>
			<ul className={styles.badgeList}>
				{CLAUDE_ACADEMY_BADGES.map(({ badgeId, courseId, title }) => {
					const courseHref = `${CLAUDE_ACADEMY_COURSE_BASE_URL}/${courseId}`;

					return (
						<li key={badgeId} className={styles.badge}>
							<ExternalLink
								className={styles.badgeImageLink}
								href={courseHref}
								title={title}
							>
								<img
									alt={`${title} Claude Academy badge`}
									className={styles.badgeImage}
									src={`${CERTIFICATE_BASE_PATH}/${badgeId}.png`}
								/>
							</ExternalLink>

							{/* The title links to the course; the icon below it opens the
							    certificate. Separate anchors, since one cannot nest inside
							    the other. */}
							<p className={styles.titleRow}>
								<ExternalLink
									className={styles.badgeTitle}
									href={courseHref}
									title={title}
								>
									{title}
								</ExternalLink>
								<ExternalLink
									aria-label={`${title} certificate (pdf)`}
									className={styles.certificateLink}
									href={`${CERTIFICATE_BASE_PATH}/${badgeId}.pdf`}
									title={`${title} certificate (pdf)`}
								>
									<SvgIconPdf color="currentColor" size={18} />
								</ExternalLink>
							</p>
						</li>
					);
				})}
			</ul>
		</div>
	</section>
);
