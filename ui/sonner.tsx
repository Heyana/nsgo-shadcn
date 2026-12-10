import { Toaster as BaseToaster, toast as baseToast } from "./toast";

export interface ToasterProps {
  class?: string;
}

export function Toaster(props: ToasterProps) {
  return <BaseToaster class={props.class} />;
}

export const toast = baseToast;
