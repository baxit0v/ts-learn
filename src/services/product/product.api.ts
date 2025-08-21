import { keepPreviousData, useQuery } from "@tanstack/react-query"
import type { SearchParams } from "../service.types"
import { ProductService } from "./product.service"

export const useGetAllProduct = (params: SearchParams) => {
	return useQuery({
		queryKey: ["product", ...Object.values(params)],
		queryFn: () => ProductService.getAll(params),
		placeholderData: keepPreviousData,
	})
}

export const useGetByIdProduct = (id: string | number) => {
	return useQuery({
		queryKey: ["product", id],
		queryFn: () => ProductService.getById(id),
		enabled: !!id,
	})
}
