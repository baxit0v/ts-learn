import { keepPreviousData, useQuery } from "@tanstack/react-query"
import type { SearchParams } from "../service.types"
import { ContactService } from "./contact.service"

export const useGetAllContact = (params: SearchParams) => {
	return useQuery({
		queryKey: ["contact", ...Object.values(params)],
		queryFn: () => ContactService.getAll(params),
		placeholderData: keepPreviousData,
	})
}

export const useGetByIdContact = (id: string | number) => {
	return useQuery({
		queryKey: ["contact", id],
		queryFn: () => ContactService.getById(id),
		enabled: !!id,
	})
}
