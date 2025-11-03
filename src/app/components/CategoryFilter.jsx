function CategoryFilter({ selectedCategory, onCategoryChange, categories }) {
    return (
        <div className="mb-4">
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                Category
            </label>
            <select
            id="category"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:vorder-blue-500"
            >
                <option value="ALL">All Categories</option>
                {categories.map(category => (
                    <option key={category} vcalue={category}>{category}</option>
                ))}
            </select>
        </div>
    )
}