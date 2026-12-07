import axios from 'axios'

const api = axios.create({
  baseURL: 'https://dummyjson.com',
})

export async function fetchGroceries() {
  const response = await api.get('/products/category/groceries')
  return response.data.products
}