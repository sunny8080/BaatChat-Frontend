import { QueryClient } from '@tanstack/react-query';
import type MessageInterface from '../interfaces/MessageInterface';
import type UserInterface from '../interfaces/UserInterface';

/**
 * Shared TanStack Query client used by the frontend to manage server-state
 * caching, background refetching, and query invalidation.
 */
export const queryClient = new QueryClient();

/**
 * Appends a newly received message to the cached chat details query.
 *
 * @param chatId - ID of the chat whose cached messages should be updated.
 * @param msg - Message to append to the cached chat details.
 */
export const addMessageInCache = (chatId: string, msg: MessageInterface) => {
  queryClient.setQueryData(['chatDetails', chatId], (old: any) => {
    if (!old) return old;
    return {
      ...old,
      messages: [...(old.messages ?? []), msg],
    };
  });
};

/**
 * Removes a message from the cached chat details query.
 *
 * @param chatId - ID of the chat whose cache should be updated.
 * @param msgId - ID of the message to remove from cached messages.
 */
export const removeMessageInCache = (chatId: string, msgId: string) => {
  queryClient.setQueryData(['chatDetails', chatId], (old: any) => {
    if (!old) return old;
    const messages = old.messages?.filter(({ id }: MessageInterface) => id !== msgId) ?? [];

    return {
      ...old,
      messages,
    };
  });
};

/**
 * Replaces cached active members for a chat details query.
 *
 * @param chatId - ID of the chat whose active members should be updated.
 * @param activeMembers - Latest active members list.
 */
export const updateActiveMembersInCache = (chatId: string, activeMembers: UserInterface[]) => {
  queryClient.setQueryData(['chatDetails', chatId], (old: any) => {
    if (!old) return old;

    return {
      ...old,
      activeMembers,
    };
  });
};

/**
 * Clears all cached messages for a chat details query.
 *
 * @param chatId - ID of the chat whose messages should be cleared.
 */
export const removeAllMessageInCache = (chatId: string) => {
  queryClient.setQueryData(['chatDetails', chatId], (old: any) => {
    if (!old) return old;
    return {
      ...old,
      messages: [],
    };
  });
};
