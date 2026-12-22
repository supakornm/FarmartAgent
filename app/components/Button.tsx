import type { ComponentProps } from "react";
import styles from "./Button.module.css";

type Props = Omit<ComponentProps<"button">, "className"> & {
  variant?: "primary" | "secondary";
};

export default function Button({ variant = "primary", type = "button", ...props }: Props) {
  return <button type={type} className={`${styles.button} ${styles[variant]}`} {...props} />;
}
