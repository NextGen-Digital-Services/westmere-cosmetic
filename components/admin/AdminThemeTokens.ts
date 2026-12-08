export function getAdminPalette(dark: boolean) {
  return {
    pageBg: dark ? "bg-[#0F1A3D] text-[#FBF5EC]" : "bg-[#FBF5EC] text-[#3A2A22]",
    surface: dark ? "bg-[#142456] border-[#263B7A] text-[#FBF5EC]" : "bg-[#F3E6D3] border-[#E6D8C5] text-[#3A2A22]",
    card: dark ? "bg-[#16275B] border-[#263B7A] text-[#FBF5EC]" : "bg-[#FBF5EC] border-[#E6D8C5] text-[#3A2A22]",
    input: dark
      ? "bg-[#0F1A3D] border-[#2B4287] text-[#FBF5EC] placeholder:text-[#9CB0E3]"
      : "bg-[#FBF5EC] border-[#E6D8C5] text-[#3A2A22] placeholder:text-[#7A6A60]",
    muted: dark ? "text-[#B5C4EC]" : "text-[#7A6A60]",
    heading: dark ? "text-[#FBF5EC]" : "text-[#1B2F6B]",
    border: dark ? "border-[#263B7A]" : "border-[#E6D8C5]",
    rowHover: dark ? "hover:bg-[#1B2F6B]" : "hover:bg-[#F3E6D3]",
  };
}
