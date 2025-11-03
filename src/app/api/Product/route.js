export async function GET() {
  const products = [
    { id: '1', name: 'Laptop', price: 1200, category: 'Electronics', stock: 5 },
    { id: '2', name: 'Desk Chair', price: 150, category: 'Furniture', stock: 3 },
    { id: '3', name: 'Phone', price: 900, category: 'Electronics', stock: 4 },
    { id: '4', name: 'Wireless Headphones', price: 1200, category: 'Electronics', stock: 5 },
    { id: '5', name: 'Coffee Maker', price: 1200, category: 'Electronics', stock: 5 },
    { id: '6', name: 'Running Shoes', price: 1200, category: 'Electronics', stock: 5 },
    { id: '7', name: 'Speaker', price: 1200, category: 'Electronics', stock: 5 },
    { id: '8', name: 'Water Bottle', price: 1200, category: 'Electronics', stock: 5 },
];
  return Response.json(products);
}