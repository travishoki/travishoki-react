import React from 'react';

import { ImgPopIn } from '~animations/ImgPopIn';
import { ImageMaximizable } from '~components/ImageModal/ImageMaximizable/ImageMaximizable';
import { Panel } from '~components/Panels/Panel/Panel';
import { Panels } from '~components/Panels/Panels';
import ImgUvuGraduation from '~images/education/uvu-graduation.jpg';
import ImgUvu from '~images/education/uvu.png';

import { ImageCaption } from '../ImageCaption/ImageCaption';

import styles from './uvu.module.scss';

const SMALL_WIDTH = 600;
const SMALL_HEIGHT = 400;

const LARGE_WIDTH = 1200;
const LARGE_HEIGHT = 800;

export const Uvu = () => (
	<section className="white">
		<div className="boxed-xl">
			<Panels>
				<Panel>
					<div className={styles.uvu}>
						<h2>Utah Valley University</h2>
						<ImgPopIn
							alt="Utah Valley University Logo"
							className="center"
							src={ImgUvu}
						/>
						<div className="mb-3">
							<p>Digital Media Major</p>
							<p className="bold">Bachelor of Science</p>
							<p>Internet Technologies Emphasis</p>
							<p className={styles.date}>Started: Aug 2009</p>
							<p className={styles.date}>Graduated: May 1, 2014</p>
						</div>
						<div className="mb-3">
							<p className="bold">Associate in Applied Science</p>
							<p>Digital Communication Technology</p>
							<p className={styles.date}>Started: Aug 2009</p>
							<p className={styles.date}>Graduated: Dec 13, 2012</p>
						</div>
					</div>
				</Panel>
				<Panel>
					<ImageMaximizable
						alt="University Graduation"
						className={styles.graduationPhoto}
						dimensions={[SMALL_WIDTH, SMALL_HEIGHT]}
						src={ImgUvuGraduation}
						srcLargeDimensions={[LARGE_WIDTH, LARGE_HEIGHT]}
					/>
					<ImageCaption>(College graduation with my wife.)</ImageCaption>
				</Panel>
			</Panels>
		</div>
	</section>
);
