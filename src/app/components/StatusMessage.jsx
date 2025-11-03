function StatusMessage({ loading, error, idEmpty}) {
    if (loading) {
        return (
            <div className='felx flex-col items center justify-center py-16'>
                <Loader2 className='w-12 h-12 text-blue-600 mb-4' />
                <p className="text-gray=600 text-lg">Loading products...</p>
            </div>
        )
    }
}

if (error) {
    return (
        <div className='flex flex-col items-center justify-center py-16'>
            <AlertCircle className='w-12 h-12 text-red-600 mb-4' />
            <p className='text-red-600 text-lg font-semibold mb-2'>Error loading products</p>
            <p className='taxt-gray-600'>{error}</p>
        </div>
    )
}

if (isEMpty) {
    return (
        <div className='flex flex-col items-center justify-center py-16'>
            <Package className='w-12 h-12 text-gray-400 mb-4' />
            <p className='text-gray-600 text-lg'>No products found</p>
            <p className='text-gray-500 text-sm'>Adjust Filters</p>
        </div>
    )
}

return null;
