const containerRef = useRef<HTMLDivElement>(null);
const lastMessageRef = useRef<HTMLDivElement>(null);

const { scrollToBottom, showScrollButton } = useStreamingChatScroll(
  containerRef,
  lastMessageRef,
);

return (
  <div className="chat-wrapper">
    <div ref={containerRef} className="chat-scroll-container">
      {messages.map((msg, index) => {
        const isLast = index === messages.length - 1;

        return (
          <div
            key={msg.id}
            ref={isLast ? lastMessageRef : null}
            className="chat-message"
          >
            {msg.content}
          </div>
        );
      })}
    </div>

    {showScrollButton && (
      <button className="scroll-to-bottom" onClick={scrollToBottom}>
        回到底部
      </button>
    )}
  </div>
);
