"use client";

import Image from "next/image";

const ExplorerBtn = () => {
  return (
    <>
      <button
        type="button"
        id="explore-btn"
        className="mt-7 mx-auto"
        onClick={() => console.log("CLICK")}
      >
        <a href="#event" className="flex flex-col justify-center items-center">
          Explore Events
          <Image
            src="/icons/arrow-down.svg"
            alt="arrow down"
            width={24}
            height={24}
          />
        </a>
      </button>
    </>
  );
};

export default ExplorerBtn;
