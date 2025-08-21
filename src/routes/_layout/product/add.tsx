import { ProductForm } from "@/components/product/ProductForm"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/_layout/product/add")({
	component: RouteComponent,
})

function RouteComponent() {
	return <ProductForm />
}
