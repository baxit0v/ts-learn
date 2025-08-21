import { ContactUpdateForm } from "@/components/contact/ContactUpdateForm"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/_layout/contacts/edit/$id")({
	component: RouteComponent,
})

function RouteComponent() {
	const { id } = Route.useParams()

	return <ContactUpdateForm id={id} />
}
