import { useGetByIdProduct } from "@/services/product/product.api"
import { ProductService } from "@/services/product/product.service"
import type { ProductForm as ProductFormType } from "@/services/product/product.types"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useNavigate } from "@tanstack/react-router"
import { Button, Form, Input } from "antd"
import { useEffect } from "react"

type Props = {
	id: string | number
}

export const ProductUpdateForm = ({ id }: Props) => {
	const { data, isLoading } = useGetByIdProduct(id)

	const [form] = Form.useForm()
	const queryClient = useQueryClient()
	const navigate = useNavigate()
	const { mutate, isPending } = useMutation({
		mutationFn: ProductService.update,
		onSuccess: () => {
			form.resetFields()
			console.log("success Object update")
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
			id: Number(id),
			name: values.name,
			code: values.code,
			date: values.date,
		})
	}

	useEffect(() => {
		if (data) {
			form.setFieldsValue({
				name: data.name,
				code: data.code,
				date: data.date,
			})
		}
	}, [id, data])

	return (
		<Form
			disabled={isLoading}
			form={form}
			layout="vertical"
			onFinish={onFinish}
		>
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
				<Button
					loading={isPending || isLoading}
					block
					type="primary"
					htmlType="submit"
				>
					Сохранить
				</Button>
			</Form.Item>
		</Form>
	)
}
