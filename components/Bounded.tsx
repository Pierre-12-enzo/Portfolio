import React from "react";

type BoundedProps = {
  as?: React.ElementType;
  className?: string;
  children: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
} & React.HTMLAttributes<HTMLElement>;

export default function Bounded({
  as: Comp = "section",
  className = "",
  children,
  ref,
  ...restProps
}: BoundedProps) {
  return (
    <Comp
      ref={ref}
      className={`px-5 py-8 sm:px-6 sm:py-10 md:px-16 md:py-5 lg:py-7 ${className}`}
      {...restProps}
    >
      <div className="mx-auto w-full max-w-7xl">{children}</div>
    </Comp>
  );
}