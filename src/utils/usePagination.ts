export interface PaginationResult<T> {
  page: number
  limit: number
  total: number
  data: T[]
}

export const paginate = <T>(
  items: T[],
  page: number,
  limit: number
): PaginationResult<T> => {

  const start = (page - 1) * limit
  const end = start + limit

  const data = items.slice(start, end)

  return {
    page,
    limit,
    total: items.length,
    data
  }
}