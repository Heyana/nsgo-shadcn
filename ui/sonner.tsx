import { Toaster as BaseToaster, toast as baseToast } from "./toast";
import { cn } from "../lib/utils";

export interface ToasterProps {
  class?: string;
  className?: string;
}

export function Toaster(props: ToasterProps) {
  return <BaseToaster class={cn(props.class, props.className)} />;
}

export const toast = baseToast;
