export const getVisiblePostComments = <T>(comments: T[], showAll: boolean): T[] =>
  showAll ? comments : comments.slice(-2);