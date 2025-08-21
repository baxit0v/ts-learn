import { ProductUpdateForm } from "@/components/product/ProductUpdateForm"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/_layout/product/edit/$id")({
	component: RouteComponent,
})

function RouteComponent() {
	const { id } = Route.useParams()
	return <ProductUpdateForm id={id} />
}
