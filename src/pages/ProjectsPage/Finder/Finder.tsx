import React from 'react';

import { TechFilterType, TechKey } from '~const/Tech.const';

import { Filter } from './Filter/Filter';
import { useFinderHandlers } from './Finder.hooks';
import { SearchForm } from './SearchForm/SearchForm';

import styles from './Finder.module.scss';

export const Finder = ({
	featuredList,
	filter,
	filterList,
	filterTerm,
	onClearFilter,
	onClearSearchTerm,
	projectsLength,
	searchTerm,
	setFilter,
	setFilterTerm,
	setSearchTerm,
}: FinderProps) => {
	const {
		isFilterOpen,
		onChangeFilter,
		onChangeSearch,
		onClearAndCloseFilter,
		onSelectFilter,
		toggleOpenFilter,
	} = useFinderHandlers({
		filter,
		onClearFilter,
		searchTerm,
		setFilter,
		setFilterTerm,
		setSearchTerm,
	});

	const showResultsCount = (filter || searchTerm) && projectsLength > 0;

	return (
		<div className={styles.findSection}>
			<p className="center">
				Click on the icons below to filter my work by different technologies
			</p>

			<Filter
				featuredList={featuredList}
				filter={filter}
				filterList={filterList}
				filterTerm={filterTerm}
				isFilterOpen={isFilterOpen}
				onChangeFilter={onChangeFilter}
				onClearAndCloseFilter={onClearAndCloseFilter}
				onSelectFilter={onSelectFilter}
				toggleOpenFilter={toggleOpenFilter}
			/>

			<SearchForm
				onChangeSearch={onChangeSearch}
				onClearSearchTerm={onClearSearchTerm}
				searchTerm={searchTerm}
			/>

			{showResultsCount && (
				<p className={styles.resultsCount}>Results: {projectsLength}</p>
			)}
		</div>
	);
};

type FinderProps = {
	featuredList: TechKey[];
	filter: TechFilterType;
	filterList: TechKey[];
	filterTerm: TechFilterType;
	onClearFilter: () => void;
	onClearSearchTerm: () => void;
	projectsLength: number;
	searchTerm: string;
	setFilter: (filter: TechFilterType) => void;
	setFilterTerm: (filterTerm: TechFilterType) => void;
	setSearchTerm: (searchTerm: string) => void;
};
