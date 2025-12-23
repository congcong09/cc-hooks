const Layout = () => {
  return (
    <ChatContainer>
      <MessageList>
        <Message />
        <Message />
        <StreamingMessage /> // 最后一条 AI 消息
      </MessageList>

      <ScrollToBottomButton />
    </ChatContainer>
  );
};
