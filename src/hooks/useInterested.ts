import { useState } from "react";

export function useInterested() {
  const [isInterested, setIsInterested] = useState<boolean>(false);

  function toggleInterested() {
    setIsInterested((prev) => !prev);
  }

  return {
    isInterested,
    toggleInterested,
  };
}
