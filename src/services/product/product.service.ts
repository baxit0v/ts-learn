import { $authHost, $host } from "@/api"
import type { SearchParams } from "../service.types"
import {
	type Product,
	type ProductForm,
	type ProductResponse,
	type ProductUpdateForm,
} from "./product.types"

export const ProductService = {
	getAll: async (params: SearchParams) => {
		const res = await $host.get<ProductResponse>("/product", {
			params,
		})
		return res.data
	},
	getById: async (id: string | number) => {
		const res = await $host.get<Product>(`/product/${id}`)
		return res.data
	},
	create: async (formData: ProductForm) => {
		const res = await $authHost.post("/product", formData)
		return res.data
	},
	delete: async (id: number) => {
		const res = await $authHost.delete(`/product/${id}`)
		return res.data
	},
	update: async (formData: ProductUpdateForm) => {
		const { id, ...data } = formData
		const res = await $authHost.patch(`/product/${id}`, data)
		return res.data
	},
}
