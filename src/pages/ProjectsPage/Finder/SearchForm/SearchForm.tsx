import React from 'react';

import { faXmark } from '@fortawesome/free-solid-svg-icons';

import { FilterContainerIcon } from '../Filter/FilterContainer/FilterContainerIcon/FilterContainerIcon';

import styles from './SearchForm.module.scss';

export const SearchForm = ({
	onChangeSearch,
	onClearSearchTerm,
	searchTerm,
}: SearchFormProps) => (
	<form>
		<div className={styles.inputHolder}>
			<input
				className={styles.input}
				maxLength={25}
				onChange={onChangeSearch}
				placeholder="Search Term"
				type="text"
				value={searchTerm || ''}
			/>
			{searchTerm && (
				<FilterContainerIcon icon={faXmark} onClick={onClearSearchTerm} />
			)}
		</div>
	</form>
);

type SearchFormProps = {
	onChangeSearch: React.ChangeEventHandler<HTMLInputElement>;
	onClearSearchTerm: () => void;
	searchTerm: string;
};
