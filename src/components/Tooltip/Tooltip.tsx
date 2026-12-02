import React, { ReactNode } from 'react';

import classNames from 'classnames';

import styles from './Tooltip.module.scss';

/**
 * Wraps `children` in a positioned anchor and reveals `text` in a bubble below
 * it on hover or keyboard focus. CSS-only, so there is no state or portal; the
 * bubble stays in the DOM at `opacity: 0` so an `aria-describedby` pointing at
 * `id` still resolves for screen readers.
 *
 * Pass `className` to control the anchor's own layout (it is `inline-block` by
 * default). Pass no `text` to render the children with no bubble at all.
 */
export const Tooltip = ({
	children,
	className,
	hideOnNarrow = false,
	id,
	multiline = false,
	text,
}: TooltipProps) => (
	<span className={classNames(styles.tooltipAnchor, className)}>
		{children}
		{text && (
			<span
				className={classNames(styles.tooltip, {
					[styles.hideOnNarrow]: hideOnNarrow,
					[styles.multiline]: multiline,
				})}
				id={id}
				role="tooltip"
			>
				{text}
			</span>
		)}
	</span>
);

type TooltipProps = {
	children: ReactNode;
	className?: string;
	/**
	 * Drop the bubble entirely at narrow widths (under 800px). Use it when the
	 * anchor sits in a scrolling container, which would clip the bubble and
	 * give the container a stray scrollbar. Touch devices cannot hover it open
	 * anyway.
	 */
	hideOnNarrow?: boolean;
	id?: string;
	/** Let the text wrap to a fixed-width block instead of one nowrap line. */
	multiline?: boolean;
	text?: string;
};
