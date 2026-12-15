import React from 'react'
import {useWallpaper} from "../context/wallpaper.js";
import {UseChatStore} from "../store/UseChatStore.js";
import { useSelectedConversation } from "../hooks/useSelectedConversation.js";
import { useEffect } from "react";
import ChatSidebar from "../components/chat/ChatSidebar";
import { ChatHeader } from "../components/chat/ChatHeader";
import { MessageList } from "../components/chat/MessageList";
import { ChatComposer } from "../components/chat/ChatComposer";

function ChatPage() {

  const {frameStyle} = useWallpaper();

  const getConversations = UseChatStore((state) => state.getConversations);
  const getMessages = UseChatStore((state) => state.getMessages);
  const getUsers = UseChatStore((state) => state.getUsers);
  const subscribeToMessages = UseChatStore((state) => state.subscribeToMessages);
  const unsubscribeFromMessages = UseChatStore((state) => state.unsubscribeFromMessages);

   const { activeConversation, activeConversationId, isLargeScreen } = useSelectedConversation();

  useEffect(() => {
    getUsers();
    getConversations();
  }, [getConversations, getUsers]);

  useEffect(() => {
    if (!activeConversationId) return;

    getMessages(activeConversationId);
    subscribeToMessages(activeConversationId);

    // cleanup
    return () => unsubscribeFromMessages();
  }, [getMessages, activeConversationId, subscribeToMessages, unsubscribeFromMessages]);


  return (
    <div className="flex h-dvh flex-col overflow-hidden p-2 sm:p-3 md:p-8" style={frameStyle}>
      <div className="mx-auto flex w-full max-w-6xl flex-1 overflow-hidden rounded-2xl border border-border bg-background text-foreground">
        <ChatSidebar />

        <div
          className={`flex-1 flex-col overflow-hidden ${
            !isLargeScreen && !activeConversationId ? "hidden lg:flex" : "flex"
          }`}
        >
          <ChatHeader />
          <MessageList />

          {activeConversation ? <ChatComposer /> : null}
        </div>
      </div>
    </div>
  );
}

export default ChatPage