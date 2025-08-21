import { useFilters } from "@/hooks/useFilter"
import { useGetAllContact } from "@/services/contact/contact.api"
import type { Contact } from "@/services/contact/contact.types"
import { EditOutlined } from "@ant-design/icons"
import { useNavigate } from "@tanstack/react-router"
import { Button, Input } from "antd"
import type { ColumnsType } from "antd/es/table"
import Table from "antd/es/table"

export const ContactTable = () => {
	const { filters, setFilters } = useFilters("/_layout/contacts/")
	const navigate = useNavigate()
	const { data, isLoading } = useGetAllContact({
		...filters,
		limit: filters.limit ?? 10,
		page: filters.page ?? 1,
	})
	const columns: ColumnsType<Contact> = [
		{
			title: "Имя",
			dataIndex: "name",
			key: "name",
		},
		{
			title: "Телефон",
			dataIndex: "phoneNumber",
			key: "phoneNumber",
		},
		{
			title: "Почта",
			dataIndex: "email",
			key: "email",
		},
		{
			title: "Адрес",
			dataIndex: "address",
			key: "address",
		},
		{
			title: "Действия",
			key: "actions",
			render: (_, record) => (
				<>
					<Button
						onClick={() =>
							navigate({
								to: "/contacts/edit/$id",
								params: { id: String(record.id) },
							})
						}
						icon={<EditOutlined />}
					/>
				</>
			),
		},
	]
	return (
		<>
			<Button onClick={() => navigate({ to: "/contacts/add" })} style={{ marginBottom: 20 }}>
				Добавить контакт
			</Button>
			<Input.Search
				allowClear
				placeholder="Поиск по имени"
				onSearch={(value) => {
					setFilters({
						name: value,
					})
				}}
			/>

			<Table
				pagination={{
					current: Number(filters.page ?? 1),
					total: data?.meta.total_items ?? 0,
					pageSize: Number(filters.limit ?? 10),
					onChange: (page) => {
						setFilters({
							page: page,
						})
					},
				}}
				loading={isLoading}
				columns={columns}
				dataSource={data?.items || []}
				bordered
				rowKey={(record) => record.id}
			/>
		</>
	)
}
