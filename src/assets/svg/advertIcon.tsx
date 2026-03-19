import React from "react";
import { HiOutlineSpeakerphone } from "react-icons/hi";

interface AdvertIconProps {
  size?: string;
  useGrayScale?: boolean;
}

const AdvertIcon: React.FC<AdvertIconProps> = ({
  size = "60",
  useGrayScale = false,
}) => {
  const colors = {
    red: useGrayScale ? "#666666" : "#E5302F",
    black: useGrayScale ? "#494949" : "#000",
    white: useGrayScale ? "#f0f0f0" : "#fff",
  };

  return (


    <HiOutlineSpeakerphone size={size} color={colors.black} />
  );
};

export default AdvertIcon;
