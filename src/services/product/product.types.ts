import type { MetaResponse } from "../service.types"

export type Product = {
	id: number
	name: string
	date: string
	code: string
}

export type ProductForm = {
	name: string
	date: string
	code: string
}

export type ProductUpdateForm = Partial<Product>

export type ProductResponse = {
	meta: MetaResponse
	items: Product[]
}
