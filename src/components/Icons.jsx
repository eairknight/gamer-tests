// Smartphone icon for top of card (green outline)
export const SmartphoneIcon = () => (
  <svg
    width="64"
    height="64"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="32" cy="32" r="30" stroke="#00d632" strokeWidth="2" fill="none" />
    <rect x="24" y="18" width="16" height="28" rx="2" stroke="#00d632" strokeWidth="2" fill="none" />
    <rect x="26" y="20" width="12" height="20" rx="1" fill="#00d632" opacity="0.2" />
    <circle cx="32" cy="42" r="1.5" fill="#00d632" />
  </svg>
)

// Red Apple logo for iPhone button
export const AppleIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"
      fill="#FF0000"
    />
  </svg>
)

// Purple Android robot head icon (classic Android mascot style)
export const AndroidRobotIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Robot head - rounded rectangle shape */}
    <rect
      x="5"
      y="5"
      width="14"
      height="12"
      rx="3"
      ry="3"
      fill="#9C27B0"
    />
    {/* Left antenna */}
    <circle cx="8" cy="3" r="1.5" fill="#9C27B0" />
    {/* Right antenna */}
    <circle cx="16" cy="3" r="1.5" fill="#9C27B0" />
    {/* Left eye */}
    <circle cx="9" cy="9" r="1.2" fill="#fff" />
    {/* Right eye */}
    <circle cx="15" cy="9" r="1.2" fill="#fff" />
    {/* Mouth - smile shape */}
    <path
      d="M9 13.5 Q12 15.5 15 13.5"
      stroke="#fff"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
)

// Green arrow pointing right
export const ArrowRightIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8-8-8z"
      fill="#00d632"
    />
  </svg>
)

export const IphoneIcon = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="text-white"
  >
    <path
      d="M17 1H7C5.9 1 5 1.9 5 3V21C5 22.1 5.9 23 7 23H17C18.1 23 19 22.1 19 21V3C19 1.9 18.1 1 17 1ZM17 19H7V5H17V19Z"
      fill="currentColor"
    />
    <path d="M12 17.5C12.5523 17.5 13 17.0523 13 16.5C13 15.9477 12.5523 15.5 12 15.5C11.4477 15.5 11 15.9477 11 16.5C11 17.0523 11.4477 17.5 12 17.5Z" fill="currentColor" />
  </svg>
)

export const AndroidIcon = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="text-white"
  >
    <path
      d="M17.523 15.3414C17.2519 15.3414 17.0317 15.5675 17.0317 15.8419C17.0317 16.1163 17.2519 16.3424 17.523 16.3424C17.7942 16.3424 18.0143 16.1163 18.0143 15.8419C18.0143 15.5675 17.7942 15.3414 17.523 15.3414Z"
      fill="#00d632"
    />
    <path
      d="M6.48747 15.3414C6.21636 15.3414 5.99622 15.5675 5.99622 15.8419C5.99622 16.1163 6.21636 16.3424 6.48747 16.3424C6.75858 16.3424 6.97872 16.1163 6.97872 15.8419C6.97872 15.5675 6.75858 15.3414 6.48747 15.3414Z"
      fill="#00d632"
    />
    <path
      d="M16.7896 11.5229C16.6386 11.5229 16.5007 11.5968 16.4086 11.7246L14.4795 9.69098C14.3633 9.52393 14.3633 9.29267 14.4795 9.12562C14.5958 8.95858 14.8097 8.95858 14.9259 9.12562L16.855 11.1592C16.9713 11.3262 16.9713 11.5575 16.855 11.7246C16.7629 11.5968 16.625 11.5229 16.4739 11.5229H16.7896Z"
      fill="#00d632"
    />
    <path
      d="M7.26239 11.5229C7.11139 11.5229 6.97347 11.5968 6.88136 11.7246C6.76514 11.5575 6.76514 11.3262 6.88136 11.1592L8.81047 9.12562C8.9267 8.95858 9.14059 8.95858 9.25682 9.12562C9.37305 9.29267 9.37305 9.52393 9.25682 9.69098L7.32771 11.7246C7.2356 11.5968 7.09769 11.5229 6.94668 11.5229H7.26239Z"
      fill="#00d632"
    />
    <path
      d="M17.523 18.0156H6.48747C4.53411 18.0156 2.94775 16.4914 2.94775 14.5993V9.34845C2.94775 7.45635 4.53411 5.93212 6.48747 5.93212H17.523C19.4764 5.93212 21.0627 7.45635 21.0627 9.34845V14.5993C21.0627 16.4914 19.4764 18.0156 17.523 18.0156ZM6.48747 6.86802C5.08393 6.86802 3.93573 7.98066 3.93573 9.34845V14.5993C3.93573 15.967 5.08393 17.0797 6.48747 17.0797H17.523C18.9266 17.0797 20.0748 15.967 20.0748 14.5993V9.34845C20.0748 7.98066 18.9266 6.86802 17.523 6.86802H6.48747Z"
      fill="#00d632"
    />
  </svg>
)

// Playful Rewards logo (upward arrow in rounded square)
export const PlayfulLogo = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="2" y="2" width="20" height="20" rx="4" fill="rgb(0, 255, 0)" />
    <path
      d="M12 16V8M8 12l4-4 4 4"
      stroke="#000"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

// Green checkmark icon
export const CheckmarkIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"
      fill="#00d632"
    />
  </svg>
)

// Yellow star icon
export const StarIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
      fill="#FFD700"
    />
  </svg>
)

// Arrow pointing right (on buttons)
export const ButtonArrowIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"
      fill="white"
    />
  </svg>
)

// Gaming-themed step icons
export const SignUpIcon = () => (
  <svg
    width="48"
    height="48"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z"
      fill="#00d632"
    />
  </svg>
)

export const ChooseTaskIcon = () => (
  <svg
    width="48"
    height="48"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM19 19H5V5H19V19ZM17 12H7V10H17V12ZM15 16H7V14H15V16ZM17 8H7V6H17V8Z"
      fill="#00d632"
    />
  </svg>
)

export const EarnIcon = () => (
  <svg
    width="48"
    height="48"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M11.8 10.9C9.53 10.31 8.8 9.7 8.8 8.75C8.8 7.66 9.81 6.9 11.5 6.9C13.28 6.9 13.94 7.75 14 9H16.21C16.14 7.28 15.09 5.7 13 5.19V3H10V5.16C8.06 5.58 6.5 6.84 6.5 8.77C6.5 11.08 8.41 12.23 11.2 12.9C13.7 13.5 14.2 14.38 14.2 15.31C14.2 16 13.71 17.1 11.5 17.1C9.44 17.1 8.63 16.18 8.5 15H6.32C6.44 17.19 8.08 18.42 10 18.83V21H13V18.85C14.95 18.5 16.5 17.35 16.5 15.3C16.5 12.46 14.07 11.5 11.8 10.9Z"
      fill="#00d632"
    />
  </svg>
)

export const CashOutIcon = () => (
  <svg
    width="48"
    height="48"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M20 4H4C2.89 4 2.01 4.89 2.01 6L2 18C2 19.11 2.89 20 4 20H20C21.11 20 22 19.11 22 18V6C22 4.89 21.11 4 20 4ZM20 18H4V12H20V18ZM20 8H4V6H20V8Z"
      fill="#00d632"
    />
  </svg>
)