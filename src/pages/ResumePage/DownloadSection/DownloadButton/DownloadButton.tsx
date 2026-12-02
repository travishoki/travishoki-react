import React, { AnchorHTMLAttributes } from 'react';

import { faDownload, faLink } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import classNames from 'classnames';
import { HTMLMotionProps, motion } from 'motion/react';

import { SvgIconPdf } from '~svg/SvgIconPdf';

import styles from './DownloadButton.module.scss';

const ICON_MAP = {
	faDownload,
	faLink,
	svgIconPdf: SvgIconPdf,
};

// A FontAwesome icon is a plain object; our own SVG icons are components.
const isSvgComponent = (
	icon: (typeof ICON_MAP)[keyof typeof ICON_MAP],
): icon is typeof SvgIconPdf => typeof icon === 'function';

export const DownloadButton = ({
	accent = false,
	caption,
	delay = 0,
	icon,
	isHero = false,
	text,
	...rest
}: DownloadButtonProps) => (
	<motion.a
		animate={{ scale: 1 }}
		className={classNames(styles.downloadButton, {
			[styles.accent]: accent,
			[styles.hero]: isHero,
			[styles.secondary]: !isHero,
		})}
		initial={{ scale: 0.5 }}
		rel="noreferrer"
		target="_blank"
		transition={{ delay, duration: 0.3, ease: 'easeInOut' }}
		{...(rest as HTMLMotionProps<'a'>)}
	>
		<div className={styles.buttonText}>
			<span className={styles.label}>{text}</span>
			{caption && <span className={styles.caption}>{caption}</span>}
		</div>
		<div className={styles.icon}>
			{isSvgComponent(ICON_MAP[icon]) ? (
				React.createElement(ICON_MAP[icon], {
					className: styles.iconSvg,
					color: 'currentColor',
				})
			) : (
				<FontAwesomeIcon className={styles.iconSvg} icon={ICON_MAP[icon]} />
			)}
		</div>
	</motion.a>
);

type DownloadButtonProps = {
	/** Use the brighter palette, to lead a row of otherwise equal buttons. */
	accent?: boolean;
	caption?: string;
	delay?: number;
	href: string;
	icon: keyof typeof ICON_MAP;
	isHero?: boolean;
	text: string;
	title: string;
} & AnchorHTMLAttributes<HTMLAnchorElement>;
