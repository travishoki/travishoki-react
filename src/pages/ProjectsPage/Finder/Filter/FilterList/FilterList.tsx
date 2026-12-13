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
	const matchesTerm = (item: TechKey) =>
		filterTerm === null ||
		item.toLowerCase().indexOf(filterTerm.toLowerCase()) > -1;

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
							label={item}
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
					label={item}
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
