import React from 'react';

import { ClaudeAcademy } from './ClaudeAcademy/ClaudeAcademy';
import { Diploma } from './Diploma/Diploma';
import { SalesforceTrailhead } from './SalesforceTrailhead/SalesforceTrailhead';
import { Timpanogos } from './Timpanogos/Timpanogos';
import { TrailheadBadges } from './TrailheadBadges/TrailheadBadges';
import { Uvu } from './Uvu/Uvu';

export const EducationPage = () => (
	<div id="container">
		<h1>Education</h1>
		<ClaudeAcademy />
		<SalesforceTrailhead />
		<TrailheadBadges />
		<Uvu />
		<Diploma />
		<Timpanogos />
	</div>
);
