export const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  export const formatOption = (value: string) => {
    if (!value) return "";
    return value
      .split("_")             
      .map(word => word[0].toUpperCase() + word.slice(1)) 
      .join(" ");              
  };