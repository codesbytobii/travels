import React from "react";
import { TbCategoryPlus } from "react-icons/tb";

interface CategoryIconProps {
  size?: string;
  useGrayScale?: boolean;
}

const CategoryIcon: React.FC<CategoryIconProps> = ({
  size = "60",
  useGrayScale = false,
}) => {
  const colors = {
    red: useGrayScale ? "#666666" : "#E5302F",
    black: useGrayScale ? "#494949" : "#000",
    white: useGrayScale ? "#f0f0f0" : "#fff",
  };

  return (


    <TbCategoryPlus size={size} color={colors.black} />
  );
};

export default CategoryIcon;
