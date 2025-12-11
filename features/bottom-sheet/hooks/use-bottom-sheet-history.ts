"use client";

import { useEffect, useRef, useCallback } from "react";
import {
  BottomSheetOriginator,
  BottomSheetCaretaker,
  BottomSheetState,
} from "../memento/bottom-sheet-memento";

interface UseBottomSheetHistoryOptions {
  onStateChange?: (state: BottomSheetState) => void;
}

export function useBottomSheetHistory(options?: UseBottomSheetHistoryOptions) {
  const originatorRef = useRef<BottomSheetOriginator>(
    new BottomSheetOriginator()
  );
  const caretakerRef = useRef<BottomSheetCaretaker>(new BottomSheetCaretaker());
  const isPopStateEventRef = useRef(false);

  const pushState = useCallback(
    (newState: Partial<BottomSheetState>) => {
      if (isPopStateEventRef.current) {
        return;
      }

      const originator = originatorRef.current;
      originator.setState(newState);

      const memento = originator.save();
      caretakerRef.current.save(memento);

      const state = originator.getState();
      const historyState = { bottomSheetState: state };

      window.history.pushState(historyState, "", window.location.href);

      options?.onStateChange?.(state);
    },
    [options]
  );

  const goBack = useCallback(() => {
    const memento = caretakerRef.current.undo();
    if (memento) {
      originatorRef.current.restore(memento);
      const state = originatorRef.current.getState();
      options?.onStateChange?.(state);
      return state;
    }
    return null;
  }, [options]);

  const goForward = useCallback(() => {
    const memento = caretakerRef.current.redo();
    if (memento) {
      originatorRef.current.restore(memento);
      const state = originatorRef.current.getState();
      options?.onStateChange?.(state);
      return state;
    }
    return null;
  }, [options]);

  const getCurrentState = useCallback((): BottomSheetState => {
    return originatorRef.current.getState();
  }, []);

  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      isPopStateEventRef.current = true;

      if (event.state?.bottomSheetState) {
        originatorRef.current.setState(event.state.bottomSheetState);
        options?.onStateChange?.(event.state.bottomSheetState);
      } else {
        const previousState = goBack();
        if (!previousState) {
          const closedState: BottomSheetState = {
            isOpen: false,
            content: "",
            data: null,
            timestamp: Date.now(),
          };
          originatorRef.current.setState(closedState);
          options?.onStateChange?.(closedState);
        }
      }

      setTimeout(() => {
        isPopStateEventRef.current = false;
      }, 100);
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [goBack, options]);

  useEffect(() => {
    const initialState = originatorRef.current.getState();
    const memento = originatorRef.current.save();
    caretakerRef.current.save(memento);

    window.history.replaceState(
      { bottomSheetState: initialState },
      "",
      window.location.href
    );
  }, []);

  return {
    pushState,
    goBack,
    goForward,
    getCurrentState,
    canGoBack: () => caretakerRef.current.canUndo(),
    canGoForward: () => caretakerRef.current.canRedo(),
  };
}
