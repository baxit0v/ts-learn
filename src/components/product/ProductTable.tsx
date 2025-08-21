import { useFilters } from "@/hooks/useFilter"
import { useGetAllProduct } from "@/services/product/product.api"
import type { Product } from "@/services/product/product.types"
import { EditOutlined } from "@ant-design/icons"
import { useNavigate } from "@tanstack/react-router"
import { Button } from "antd"
import type { ColumnsType } from "antd/es/table"
import Table from "antd/es/table"

export const ProductTable = () => {
	const { filters, setFilters } = useFilters("/_layout/product/")
	const navigate = useNavigate()
	const { data, isLoading } = useGetAllProduct({
		...filters,
		limit: filters.limit ?? 10,
		page: filters.page ?? 1,
	})
	const columns: ColumnsType<Product> = [
		{
			title: "Имя",
			dataIndex: "name",
			key: "name",
		},
		{
			title: "Код",
			dataIndex: "code",
			key: "code",
		},
		{
			title: "Дата",
			dataIndex: "date",
			key: "date",
		},
		{
			title: "Действия",
			key: "actions",
			render: (_, record) => (
				<>
					<Button
						onClick={() =>
							navigate({
								to: "/product/edit/$id",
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
			<Button
				onClick={() => navigate({ to: "/product/add" })}
				style={{ marginBottom: 20 }}
			>
				Добавить контакт
			</Button>

			<Table
				pagination={{
					current: Number(filters.page ?? 1),
					total: data?.meta.total_items ?? 0,
					pageSize: Number(filters.limit ?? 10),
					showSizeChanger: false,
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
