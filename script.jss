export const getProtocolDay = () => {
  const startDate = new Date("2026-03-05T00:00:00");
  const today = new Date();
  const diffTime = today.getTime() - startDate.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
  
  // Logic: Day 1 starts March 5th; caps at 60
  if (diffDays < 1) return 1; 
  if (diffDays > 60) return 60;
  return diffDays;
};
