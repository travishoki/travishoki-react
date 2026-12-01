import React from 'react';

import ImgAnthropic from '~images/education/anthropic.png';

import styles from './AnthropicIcon.module.scss';

/**
 * The Anthropic mark, for the Claude Academy heading. Mirrors SalesforceIcon
 * beside it. Decorative, since the heading text already names Anthropic.
 */
export const AnthropicIcon = () => (
	<img alt="" className={styles.anthropicIcon} src={ImgAnthropic} />
);
