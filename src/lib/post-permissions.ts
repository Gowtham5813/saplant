export const canDeletePost = (postAuthorId: string, currentUserId?: string | null) =>
  Boolean(currentUserId && postAuthorId === currentUserId);