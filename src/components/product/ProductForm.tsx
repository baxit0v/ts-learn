import { ProductService } from "@/services/product/product.service"
import type { ProductForm as ProductFormType } from "@/services/product/product.types"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useNavigate } from "@tanstack/react-router"
import { Button, Form, Input } from "antd"

export const ProductForm = () => {
	const [form] = Form.useForm()
	const queryClient = useQueryClient()
	const navigate = useNavigate()
	const { mutate, isPending } = useMutation({
		mutationFn: ProductService.create,
		onSuccess: async () => {
			form.resetFields()
			console.log("success Object created")
			queryClient.refetchQueries({
				queryKey: ["product"],
			})
			navigate({
				to: "/product",
			})
		},
		onError: (error) => {
			console.log(error)
		},
	})

	const onFinish = (values: ProductFormType) => {
		mutate({
			name: values.name,
			code: values.code,
			date: values.date,
		})
	}

	return (
		<Form form={form} layout="vertical" onFinish={onFinish}>
			<Form.Item<ProductFormType>
				name={"name"}
				label="Имя"
				rules={[
					{ min: 1, message: "Минимум 1 символ" },
					{ max: 50, message: "Максимум 50 символов" },
					{
						required: true,
						message: "Обязательное поле",
					},
				]}
			>
				<Input />
			</Form.Item>
			<Form.Item<ProductFormType>
				name={"code"}
				label="Код"
				rules={[
					{ min: 1, message: "Минимум 1 символ" },
					{ max: 50, message: "Максимум 50 символов" },
					{
						required: true,
						message: "Обязательное поле",
					},
				]}
			>
				<Input />
			</Form.Item>
			<Form.Item<ProductFormType>
				name={"date"}
				label="Дата"
				rules={[
					{ min: 1, message: "Минимум 1 символ" },
					{ max: 50, message: "Максимум 50 символов" },
					{
						required: true,
						message: "Обязательное поле",
					},
				]}
			>
				<Input />
			</Form.Item>
			<Form.Item label={null}>
				<Button loading={isPending} block type="primary" htmlType="submit">
					Сохранить
				</Button>
			</Form.Item>
		</Form>
	)
}
