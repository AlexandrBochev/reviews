import { type HTMLAttributes, type ReactNode } from "react";

type CardProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
};

export const Card = ({ children }: CardProps) => {
  return (
    <article
      className="
        w-[90vw] max-w-150 bg-white text-center py-6 px-8
        rounded-lg shadow-1 transition-all duration-300 hover:shadow-3
      "
    >
      {children}
    </article>
  );
};
