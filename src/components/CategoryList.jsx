import { CategoryItem } from './CategoryItem';

function CategoryList({ catalog = [] }) {
	return (
		<div className='list'>
			{catalog.map(e => (
				<CategoryItem key={e.idCategory} {...e} />
			))}
		</div>
	);
}

export { CategoryList };
