import { useQuery } from '@tanstack/react-query'
import { fetchGroceries } from '../../api/products.js'

export function useProducts() {
  return useQuery({
    queryKey: ['products', 'groceries'],
    queryFn: fetchGroceries,
    staleTime: 5 * 60_000,
  })
}