const KhemiaIcon = ({ size = 10, color = "green" }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill={color}
    >
      <defs>
        <clipPath id="clipPath4996535063">
          <path
            transform="matrix(1 0 0 1 0 0)"
            d="M0 0L32 0L32 32L0 32L0 0Z"
            fillRule="nonzero"
          />
        </clipPath>
      </defs>
      <g clipPath="url(#clipPath4996535063)">
        <path
          transform="matrix(1 0 0 1 0 0)"
          d="M29.325 25.2188L22 13.4375L22 4L22.5 4C23.3312 4 24 3.33125 24 2.5L24 1.5C24 0.66875 23.3312 0 22.5 0L9.5 0C8.66875 0 8 0.66875 8 1.5L8 2.5C8 3.33125 8.66875 4 9.5 4L10 4L10 13.4375L2.675 25.2188C0.84375 28.1625 2.95625 32 6.43125 32L25.5688 32C29.05 32 31.1562 28.1562 29.325 25.2188M10.6187 20L13.6313 15.15C13.8625 14.825 13.9937 14.425 13.9937 14L13.9937 4L17.9937 4L17.9937 14C17.9937 14.4312 18.1313 14.825 18.3563 15.15L21.3687 20L10.6187 20"
          fillRule="nonzero"
          fill={color}
        />
      </g>
    </svg>
  );
};

export default KhemiaIcon;
