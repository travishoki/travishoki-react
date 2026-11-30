/**
 * @jest-environment jsdom
 */
import React from 'react';

import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';

import { Tooltip } from './Tooltip';

describe('Tooltip', () => {
	it('should render the bubble with the given id', async () => {
		render(
			<Tooltip id="tip" text="A description">
				<button>Anchor</button>
			</Tooltip>,
		);

		const tooltip = screen.getByRole('tooltip', { hidden: true });

		expect(tooltip).toHaveTextContent('A description');
		expect(tooltip).toHaveAttribute('id', 'tip');
		expect(screen.getByRole('button')).toBeInTheDocument();
	});

	it('should not render a bubble without text', async () => {
		render(
			<Tooltip>
				<button>Anchor</button>
			</Tooltip>,
		);

		expect(screen.queryByRole('tooltip', { hidden: true })).toBeNull();
		expect(screen.getByRole('button')).toBeInTheDocument();
	});
});
