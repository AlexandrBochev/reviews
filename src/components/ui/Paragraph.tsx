import type { HTMLAttributes } from "react";

type ParagraphProps = HTMLAttributes<HTMLElement> & {
  text?: string;
};

export const Paragraph = ({ text, children }: ParagraphProps) => {
  return (
    <>
      <p className="min-h-24 text-gray-600 leading-6">{children ? children : text}</p>
      <hr className="my-3 text-gray-300"/>
    </>
  );
};
