import type { ControllerRenderProps } from "react-hook-form";
import z from "zod";

export type StockStatusCode = "IN_STOCK" | "OUT_OF_STOCK";

export interface StockInfo {
  stockStatusCode?: StockStatusCode;
  stockQuantity?: number;
}

export type option = {
  id: string;
  label: string;
  stockInfo: StockInfo;
  color?: string;
  value: string;
};

export interface Hinges {
  label: string;
  id: string;
  name: FieldName;
  options?: option[];
  min?: number;
  max?: number;
}

export interface ProductImagesProps {
  images: Array<{
    srcset: string;
    src: string;
    alt: string;
    width: number;
    height: number;
    sizes: string;
  }>;
}

export interface ReviewsProps {
  rate: number;
  totalReviewers: number;
}

export interface PriceProps {
  regular: number;
  sale?: number;
  currency: string;
  text?: string;
}

export interface ProductInfoProps {
  info?: Array<{
    label: string;
    value: string;
  }>;
}

export type FormType = z.infer<typeof formSchema>;
export type FieldName = keyof FormType;

export type SizeOptionProps = option;

export interface RadioGroupProps {
  options?: Array<option>;
  field: ControllerRenderProps<FormType>;
}

export interface ProductFormProps {
  hinges?: Record<FieldName, Hinges>;
  selected: FormType;
}
export interface ProductDetailComponentProps {
  className?: string;
}
export const formSchema = z.object({
  color: z.string(),
  quantity: z.number().min(1),
  size: z.string(),
});
