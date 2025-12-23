import { useEffect, useRef, useState } from "react";

interface Options {
  threshold?: number;
}

export function useStreamingChatScroll(
  containerRef: React.RefObject<HTMLElement>,
  lastMessageRef: React.RefObject<HTMLElement>,
  options: Options = {},
) {
  const { threshold = 32 } = options;

  const shouldAutoScrollRef = useRef(true);
  const rafRef = useRef<number | null>(null);
  const [showScrollButton, setShowScrollButton] = useState(false);

  /** 判断是否在底部 */
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const onScroll = () => {
      const distance =
        container.scrollHeight - container.scrollTop - container.clientHeight;

      const atBottom = distance <= threshold;
      shouldAutoScrollRef.current = atBottom;
      setShowScrollButton(!atBottom);
    };

    container.addEventListener("scroll", onScroll);
    return () => container.removeEventListener("scroll", onScroll);
  }, [threshold, containerRef]);

  /** 实际滚动动作（rAF 合并） */
  const scrollToBottom = (force = false) => {
    if (!force && !shouldAutoScrollRef.current) return;
    if (rafRef.current != null) return;

    rafRef.current = requestAnimationFrame(() => {
      const el = containerRef.current;
      if (el) {
        el.scrollTop = el.scrollHeight;
      }
      rafRef.current = null;
    });
  };

  /** 监听最后一条消息高度变化（token / markdown / image） */
  useEffect(() => {
    const target = lastMessageRef.current;
    if (!target) return;

    const resizeObserver = new ResizeObserver(() => {
      scrollToBottom();
    });

    resizeObserver.observe(target);

    return () => {
      resizeObserver.disconnect();
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [lastMessageRef]);

  return {
    scrollToBottom: () => scrollToBottom(true),
    showScrollButton,
  };
}
