import React from "react";
import { MdOutlinePriceChange } from "react-icons/md";

interface MarkupIconProps {
  size?: string;
  useGrayScale?: boolean;
}

const MarkupIcon: React.FC<MarkupIconProps> = ({
  size = "60",
  useGrayScale = false,
}) => {
  const colors = {
    red: useGrayScale ? "#666666" : "#E5302F",
    black: useGrayScale ? "#494949" : "#000",
    white: useGrayScale ? "#f0f0f0" : "#fff",
  };

  return (


    <MdOutlinePriceChange size={size} color={colors.black} />
  );
};

export default MarkupIcon;
