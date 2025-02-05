const WhatsAppIcon = ({ size = 24, color = "green" }) => {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={color}
      >
        <path d="M12 2C6.48 2 2 6.48 2 12c0 2.22.73 4.27 1.97 5.97L2 22l4.22-1.08A9.939 9.939 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm1.2 14.5c-2.5 0-4.5-2-4.5-4.5 0-.34.03-.67.1-.99l-.94-.94c-.55.9-.86 1.96-.86 3.1 0 3.31 2.69 6 6 6 1.13 0 2.19-.31 3.1-.86l-.94-.94c-.32.07-.65.1-.99.1z"/>
      </svg>
    );
  };
  
  export default WhatsAppIcon;
  