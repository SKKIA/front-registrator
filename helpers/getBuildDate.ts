/**
 * Gets the build date from environment variable or returns "dev" if not available
 * @returns Build date string or "dev" for development mode
 */
export function getBuildDate(): string {
  // Check if we have the build date from Docker build
  const buildDate = process.env.NEXT_PUBLIC_BUILD_DATE;
  
  if (buildDate) {
    // Format the date if it's available
    try {
      const date = new Date(buildDate);
      // Check if the date is valid
      if (isNaN(date.getTime())) {
        // If date is invalid, return the raw value
        return buildDate;
      }
      return date.toLocaleDateString('ru-RU', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      // If date parsing fails, return the raw value
      return buildDate;
    }
  }
  
  // Return "dev" if no build date is available (development mode)
  return "dev";
}