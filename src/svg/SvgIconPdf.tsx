import React, { ReactElement } from 'react';

import { SvgIconProps, svgDefaultProps } from './const';

/**
 * A document with a download arrow, for links that open a PDF.
 *
 * Stroked rather than filled, unlike the other icons here, because this one
 * is used small on a dark background where a solid glyph collapses into an
 * unreadable blob.
 */
export const SvgIconPdf = ({
	className,
	color = svgDefaultProps.color,
	size = svgDefaultProps.size,
}: SvgIconProps): ReactElement => (
	<svg
		aria-hidden="true"
		className={className}
		fill="none"
		height={size}
		stroke={color}
		strokeLinecap="round"
		strokeLinejoin="round"
		strokeWidth="1.8"
		viewBox="0 0 24 24"
		width={size}
		xmlns="http://www.w3.org/2000/svg"
	>
		{/* Page outline, with the top-right corner folded back. */}
		<path d="M13.5 2.75H6.25a1.5 1.5 0 0 0-1.5 1.5v15.5a1.5 1.5 0 0 0 1.5 1.5h11.5a1.5 1.5 0 0 0 1.5-1.5V8.25z" />
		<path d="M13.5 2.75v4a1.5 1.5 0 0 0 1.5 1.5h4.25" />
		{/* Download arrow. */}
		<path d="M12 11.75v5.5" />
		<path d="M9.5 14.75 12 17.25l2.5-2.5" />
	</svg>
);
