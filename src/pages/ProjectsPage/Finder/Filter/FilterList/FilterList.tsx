import React from 'react';

import { TechFilterType, TechKey } from '~const/Tech.const';

import { ItemContent } from '../ItemContent/ItemContent';

import styles from './FilterList.module.scss';

export const FilterList = ({
	featuredList,
	filterList,
	filterTerm,
	onClearAndCloseFilter,
	onSelectFilter,
}: FilterItemsProps) => {
	// The keys are screaming snake case, so the underscores come out for display.
	const toLabel = (item: TechKey) => item.replace(/_/g, ' ');

	const matchesTerm = (item: TechKey) => {
		if (filterTerm === null) return true;

		// Match what is on screen, so typing "react js" finds the row now that it
		// no longer reads REACT_JS. Underscores still work for anyone who types one.
		const term = filterTerm.toLowerCase().replace(/_/g, ' ');

		return toLabel(item).toLowerCase().indexOf(term) > -1;
	};

	const filterListFiltered = filterList.filter(matchesTerm);
	const featuredFiltered = featuredList.filter(matchesTerm);

	if (filterListFiltered.length === 0) {
		return <p className="center pt-2">No Results</p>;
	}

	return (
		<div className={styles.filterList}>
			{!filterTerm && (
				<ItemContent
					label="All"
					onClick={onClearAndCloseFilter}
					techKey="all"
				/>
			)}

			{featuredFiltered.length > 0 && (
				<>
					<p className={styles.sectionHeading}>Featured</p>

					{featuredFiltered.map((item) => (
						// Featured keys also appear in the alphabetical list below, so
						// the key is prefixed to keep the two copies distinct.
						<ItemContent
							key={`featured-${item}`}
							className={styles.listOption}
							label={toLabel(item)}
							onClick={onSelectFilter}
							techKey={item}
						/>
					))}
				</>
			)}

			<p className={styles.sectionHeading}>All Tech</p>

			{filterListFiltered.map((item) => (
				<ItemContent
					key={item}
					className={styles.listOption}
					label={toLabel(item)}
					onClick={onSelectFilter}
					techKey={item}
				/>
			))}
		</div>
	);
};

type FilterItemsProps = {
	featuredList: TechKey[];
	filterList: TechKey[];
	filterTerm: string | null;
	onClearAndCloseFilter: () => void;
	onSelectFilter: (filter: TechFilterType) => void;
};
