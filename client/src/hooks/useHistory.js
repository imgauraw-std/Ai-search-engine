import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  fetchHistoryApi,
  saveHistoryApi,
  deleteHistoryApi,
  clearHistoryApi,
} from "../services/api";

export default function useHistory() {
  const { user, token, loading: authLoading } = useAuth();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch history whenever the authenticated user changes
  useEffect(() => {
    let active = true;

    const loadHistory = async () => {
      if (authLoading) return;

      if (!user || !token) {
        setHistory([]);
        setLoading(false);
        return;
      }

      setLoading(true);

      try {
        const data = await fetchHistoryApi();

        if (active) {
          setHistory(
            (data.history || []).map((item) => ({
              ...item,
              id: item._id,
            })),
          );
        }
      } catch (error) {
        console.error("History fetch error:", error.message);

        if (active) {
          setHistory([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadHistory();

    return () => {
      active = false;
    };
  }, [user, token, authLoading]);

  // Save a new history entry
  const addItem = useCallback(
    async (
      query,
      mode = "web",
      answer = "",
      sources = [],
      relatedQuestions = [],
    ) => {
      if (!user || !token) return;

      try {
        const data = await saveHistoryApi({
          query,
          mode,
          answer,
          sources,
          relatedQuestions,
        });

        const savedItem = {
          ...data.history,
          id: data.history._id,
        };

        setHistory((previous) =>
          [
            savedItem,
            ...previous.filter(
              (item) => item._id !== savedItem._id && item.query !== query,
            ),
          ].slice(0, 50),
        );
      } catch (error) {
        console.error("History save error:", error.message);
      }
    },
    [user, token],
  );

  // Delete one history item
  const removeItem = useCallback(async (id) => {
    try {
      await deleteHistoryApi(id);

      setHistory((previous) => previous.filter((item) => item._id !== id));
    } catch (error) {
      console.error("History delete error:", error.message);
    }
  }, []);

  // Clear all history
  const clearAll = useCallback(async () => {
    try {
      await clearHistoryApi();
      setHistory([]);
    } catch (error) {
      console.error("History clear error:", error.message);
    }
  }, []);

  return { history, addItem, removeItem, clearAll, loading };
}
