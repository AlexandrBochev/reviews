import type { FC, ImgHTMLAttributes } from "react";
import { FaQuoteRight } from "react-icons/fa";

type ImageProps = ImgHTMLAttributes<HTMLImageElement>

export const Image: FC<ImageProps> = ({...props}) => {
  return (
    <div
      className="
        relative size-37.5 rounded-full mx-auto mb-6
        before:content-[''] before:w-full before:h-full before:bg-primary-500
        before:absolute before:-top-1 before:-right-2 before:rounded-full
      "
    >
      <img
        className="relative size-full block object-cover rounded-full"
        {...props}
      />
      <div
        className="
          absolute flex text-white bg-primary-500 inset-1
          size-10 items-center justify-center rounded-full
        "
      >
        <FaQuoteRight />
      </div>
    </div>
  );
};
