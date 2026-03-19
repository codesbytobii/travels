import React from "react";
import { BsChatQuote } from "react-icons/bs";

interface TestimonialsIconProps {
  size?: string;
  useGrayScale?: boolean;
}

const TestimonialsIcon: React.FC<TestimonialsIconProps> = ({
  size = "60",
  useGrayScale = false,
}) => {
  const colors = {
    primary: useGrayScale ? "#494949" : "#000",
  };

  return (
    <BsChatQuote size={size} color={colors.primary} />
  );
};

export default TestimonialsIcon;