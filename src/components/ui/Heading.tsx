import type { HTMLAttributes } from "react";

type headingProps = HTMLAttributes<HTMLElement> & {
  title: string;
  subtitle: string;
};

export const Heading = ({ title, subtitle }: headingProps) => {
  return (
    <header>
      <h2 className="text-4xl capitalize">{title}</h2>
      <p className="uppercase my-3 text-primary-500 text-sm font-semibold tracking-wide">
        {subtitle}
      </p>
    </header>
  );
};
