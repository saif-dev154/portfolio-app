interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
}

export default function LoadingSpinner({ size = "md" }: LoadingSpinnerProps) {
  const sizeMap = { sm: "w-4 h-4", md: "w-6 h-6", lg: "w-10 h-10" };

  return (
    <div
      className={`${sizeMap[size]} border-2 border-t-transparent rounded-full animate-spin`}
      style={{ borderColor: "var(--accent)", borderTopColor: "transparent" }}
      role="status"
      aria-label="Loading"
    />
  );
}
