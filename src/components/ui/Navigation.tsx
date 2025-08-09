import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Button } from "./Button";
import { useIndexChange } from "../../hooks";
import type { Dispatch, SetStateAction } from "react";

const INFINITE_SWITCHING = "infinite switching"

type NavigationProps = {
  index: number;
  setIndex: Dispatch<SetStateAction<number>>;
  personCount: number;
};

export const Navigation = ({ index, setIndex, personCount }: NavigationProps) => {
  const { isInfiniteSwitching, setIsInfiniteSwitching, handleIndexChange } = useIndexChange({ personCount, setIndex })

  const buttons = [
    {
      key: "left",
      content: <FaChevronLeft />,
      onClick: () => handleIndexChange(index - 1),
      isDisabled: isInfiniteSwitching ? false : index < 1,
    },
    {
      key: "right",
      content: <FaChevronRight />,
      onClick: () => handleIndexChange(index + 1),
      isDisabled: isInfiniteSwitching ? false : index === personCount - 1,
    },
  ];

  return (
    <>
      <label className="text-primary-500 capitalize cursor-pointer">
        <input
          type="checkbox"
          onChange={() => setIsInfiniteSwitching(!isInfiniteSwitching)}
          className="mr-2"
        />
        {INFINITE_SWITCHING}
      </label>
      <div className="w-full flex items-center justify-center text-xl py-5">
        {buttons.map(({ key, content, onClick, isDisabled }) => (
          <Button
            key={key}
            onClick={onClick}
            variant={"ghost"}
            isDisabled={isDisabled}
          >
            {content}
          </Button>
        ))}
      </div>
    </>
  );
};
