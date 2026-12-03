import React, { useState } from 'react';

import classNames from 'classnames';

import { GalleryImage } from '~components/ImageGallery/types';
import { ImageModalCaption } from '~components/ImageModal/ImageModalCaption/ImageModalCaption';
import { OverlayWithIcon } from '~components/OverlayWithIcon/OverlayWithIcon';

import styles from './Image.module.scss';

export const Image = ({
	className,
	image,
	setDimensions,
	setModalOpen,
	square = true,
}: ImageProps) => {
	const { alt, caption, filename } = image;
	const [hovered, setHovered] = useState(false);

	const onLoad = (event: React.SyntheticEvent<HTMLImageElement>) =>
		setDimensions([
			event.currentTarget.naturalWidth,
			event.currentTarget.naturalHeight,
		]);

	return (
		<div
			className={classNames(
				styles.imageWrapper,
				!square && styles.imageWrapperRect,
				className,
			)}
			onMouseEnter={() => setHovered(true)}
			onMouseLeave={() => setHovered(false)}
		>
			<OverlayWithIcon onClick={() => setModalOpen(true)} visible={hovered} />
			<img
				alt={alt}
				className={classNames(styles.image, !square && styles.imageRect)}
				loading="lazy"
				onLoad={onLoad}
				src={filename}
			/>
			{caption && <ImageModalCaption>{caption}</ImageModalCaption>}
		</div>
	);
};

type ImageProps = {
	className?: string;
	image: GalleryImage;
	setDimensions: (size: number[]) => void;
	setModalOpen: (isOpen: boolean) => void;
	square?: boolean;
};
