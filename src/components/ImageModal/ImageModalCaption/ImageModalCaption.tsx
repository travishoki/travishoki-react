import React, { useState } from 'react';

import { ButtonHide } from './ButtonHide/ButtonHide';
import { ButtonShow } from './ButtonShow/ButtonShow';

import styles from './ImageModalCaption.module.scss';

export const ImageModalCaption = ({
	children,
	size = 'sm',
}: ImageModalCaptionProps) => {
	const [visible, setVisible] = useState(true);

	const isSmall = size === 'sm';

	if (!visible) {
		return <ButtonShow onClick={() => setVisible(true)} size={size} />;
	}

	return (
		<div className={isSmall ? styles.captionSm : styles.captionLg}>
			{children}
			<ButtonHide onClick={() => setVisible(false)} size={size} />
		</div>
	);
};

type ImageModalCaptionProps = {
	children: React.ReactNode;
	size?: 'sm' | 'lg';
};
