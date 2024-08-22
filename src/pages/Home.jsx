import { useEffect, useState } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import { getAllCategories } from '../api';
import { CategoryList } from '../components/CategoryList';
import { Preloader } from '../components/Preloader';
import { Search } from '../components/Search';

function Home() {
	const [catalog, setCatalog] = useState([]);
	const [filteredCatalog, setFilteredCatalog] = useState([]);
	const { pathname, search } = useLocation();
	const { push } = useHistory();

	const handleSearch = str => {
		setFilteredCatalog(
			catalog.filter(item =>
				item.strCategory.toLowerCase().includes(str.toLowerCase())
			)
		);
		push({
			pathname,
			search: `?search=${str}`,
		});
	};

	useEffect(() => {
		const fetchData = async () => {
			try {
				const data = await getAllCategories();
				if (Array.isArray(data.categories)) {
					setCatalog(data.categories);
					const searchTerm = search ? search.split('=')[1]?.toLowerCase() : '';
					setFilteredCatalog(
						data.categories.filter(item =>
							item.strCategory.toLowerCase().includes(searchTerm)
						)
					);
				} else {
					console.error('Expected data.categories to be an array');
				}
			} catch (error) {
				console.error('Failed to fetch categories:', error);
			}
		};

		fetchData();
	}, [search]);

	return (
		<>
			<Search cb={handleSearch} />
			{!catalog.length ? (
				<Preloader />
			) : (
				<CategoryList catalog={filteredCatalog} />
			)}
		</>
	);
}

export { Home };
