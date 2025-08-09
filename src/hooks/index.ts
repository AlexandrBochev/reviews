import { useState, type Dispatch, type SetStateAction } from "react";

export const useGetIndex = (initialIndex: number, personCount: number) => {
  const [index, setIndex] = useState(initialIndex);

  const getSurpriseIndex = () => {
    const surpriseIndex = Math.floor(Math.random() * personCount);
    if (index === surpriseIndex) {
      getSurpriseIndex();
      return;
    }
    setIndex(surpriseIndex);
  };

  return { index, setIndex, getSurpriseIndex };
};

type UseIndexChangeProps = {
  setIndex: Dispatch<SetStateAction<number>>;
  personCount: number;
};

export const useIndexChange = ({ personCount, setIndex }: UseIndexChangeProps) => {
  const [isInfiniteSwitching, setIsInfiniteSwitching] = useState(false);

  const handleIndexChange = (index: number) => {
    // const newIndex = index < 0 ? lastIndex : index > lastIndex ? 0 : index;
    const newIndex = index < 0 ? personCount - 1 : index % personCount;
    setIndex(isInfiniteSwitching ? newIndex : index);
  };

  return { isInfiniteSwitching, setIsInfiniteSwitching, handleIndexChange };
};
