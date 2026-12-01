import React from 'react';

import { HowItsMadeLink } from './HowItsMadeLink/HowItsMadeLink';
import { GITHUB_LINK, HOW_ITS_MADE_LINKS } from './HowItsMadeLinkList.data';

import styles from './HowItsMadeLinkList.module.scss';

export const HowItsMadeLinkList = () => {
	return (
		<section className="primary-three p-0">
			<div className="boxed">
				<div className={styles.howItsMadeLinks}>
					<div className={styles.githubItem}>
						<HowItsMadeLink
							description={GITHUB_LINK.description}
							href={GITHUB_LINK.href}
							icon={GITHUB_LINK.icon}
							label={GITHUB_LINK.label}
						/>
					</div>

					<div className={styles.linkRow}>
						{HOW_ITS_MADE_LINKS.map(
							({ description, href, icon, itemKey, label }) => (
								<div key={itemKey} className={styles.howItsMadeLinkItem}>
									<HowItsMadeLink
										description={description}
										href={href}
										icon={icon}
										label={label}
									/>
								</div>
							),
						)}
					</div>
				</div>
			</div>
		</section>
	);
};
