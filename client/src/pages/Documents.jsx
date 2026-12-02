import { useRef, useState } from "react";
import {
  UploadCloud,
  FileText,
  Send,
  Loader2,
  X,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { uploadDocumentApi, askDocumentApi } from "../services/api";

export default function Documents({ onAddHistory }) {
  const fileInputRef = useRef(null);

  const [documentData, setDocumentData] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [question, setQuestion] = useState("");
  const [asking, setAsking] = useState(false);
  const [relatedQuestions, setRelatedQuestions] = useState([]);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState([]);

  const handleUpload = async (file) => {
    if (!file) return;

    setError("");
    setRelatedQuestions([]);
    setMessages([]);
    setDocumentData(null);

    if (file.type !== "application/pdf") {
      setError("Please select a PDF file.");
      return;
    }

    setUploading(true);

    try {
      const data = await uploadDocumentApi(file);

      setDocumentData({
        fileName: data.fileName,
        pageCount: data.pageCount,
        documentText: data.documentText,
      });
    } catch (err) {
      setError(err.message || "Failed to upload PDF.");
    } finally {
      setUploading(false);
    }
  };

  const handleAsk = async (questionText = question) => {
    const cleanQuestion = questionText.trim();

    if (!cleanQuestion || !documentData || asking) return;

    setError("");
    setAsking(true);
    setQuestion("");
    setRelatedQuestions([]);

    setMessages((prev) => [...prev, { role: "user", content: cleanQuestion }]);

    try {
      const data = await askDocumentApi({
        documentText: documentData.documentText,
        question: cleanQuestion,
        history: messages.slice(-10),
      });

      // Display AI response
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.answer },
      ]);

      setRelatedQuestions(data.relatedQuestions || []);

      // Save successful document question to MongoDB history
      if (onAddHistory) {
        try {
          await onAddHistory(
            cleanQuestion,
            "documents",
            data.answer || "",
            [],
            data.relatedQuestions || [],
          );
        } catch (historyError) {
          console.error("Failed to save document history:", historyError);
        }
      }
    } catch (err) {
      setError(err.message || "Failed to generate answer.");

      setMessages((prev) => prev.slice(0, -1));
      setQuestion(cleanQuestion);
    } finally {
      setAsking(false);
    }
  };

  const handleRemoveDocument = () => {
    setDocumentData(null);
    setRelatedQuestions([]);
    setMessages([]);
    setQuestion("");
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="page document-page">
      <div className="document-heading">
        <div>
          <h2>Document Intelligence</h2>
          <p className="muted">
            Upload a PDF and ask AI questions directly from its contents.
          </p>
        </div>
      </div>

      {!documentData && (
        <div
          className="dropzone document-dropzone"
          onClick={() => !uploading && fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && !uploading) {
              fileInputRef.current?.click();
            }
          }}
        >
          <div className="document-upload-icon">
            <UploadCloud size={30} />
          </div>

          <h3>Upload your PDF</h3>
          <p>Click here to select a PDF document</p>
          <span className="muted small">Maximum file size: 10 MB</span>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,application/pdf"
            hidden
            onChange={(e) => handleUpload(e.target.files?.[0])}
          />

          {uploading && (
            <div className="document-upload-loading">
              <Loader2 size={20} className="spin" />
              <span>Uploading and extracting PDF text...</span>
            </div>
          )}
        </div>
      )}

      {documentData && (
        <div className="document-file-card">
          <div className="document-file-icon">
            <FileText size={24} />
          </div>

          <div className="document-file-info">
            <strong>{documentData.fileName}</strong>
            <span>{documentData.pageCount} pages · PDF processed</span>
          </div>

          <button
            className="icon-btn"
            onClick={handleRemoveDocument}
            title="Remove document"
            aria-label="Remove document"
          >
            <X size={19} />
          </button>
        </div>
      )}

      {error && (
        <div className="error-box document-error" role="alert">
          {error}
        </div>
      )}

      {documentData && (
        <section className="document-chat">
          <div className="document-chat-heading">
            <div className="document-chat-icon">
              <MessageCircle size={19} />
            </div>

            <div>
              <h3>Ask your document</h3>
              <p className="muted">Your AI-powered document assistant</p>
            </div>
          </div>

          <div className="document-conversation">
            {messages.length === 0 && !asking && (
              <div className="document-empty-state">
                <Sparkles size={25} />
                <h4>What would you like to know?</h4>
                <p>
                  Ask a question about your uploaded document to get started.
                </p>
              </div>
            )}

            {messages.map((message, index) => (
              <div key={index} className={`document-message ${message.role}`}>
                <div className="document-message-label">
                  {message.role === "user" ? "You" : "Nexora AI"}
                </div>

                <div className="document-message-content">
                  {message.content}
                </div>
              </div>
            ))}

            {asking && (
              <div className="document-thinking">
                <Loader2 size={19} className="spin" />
                <span>AI is analyzing your document...</span>
              </div>
            )}
          </div>

          <form
            className="document-composer"
            onSubmit={(e) => {
              e.preventDefault();
              handleAsk();
            }}
          >
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask anything about your PDF..."
              disabled={asking}
              rows={2}
              maxLength={2000}
              aria-label="Ask a question about your document"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleAsk();
                }
              }}
            />

            <div className="document-composer-footer">
              <span>Enter to send · Shift + Enter for new line</span>

              <button
                type="submit"
                className="document-send-btn"
                disabled={!question.trim() || asking}
                aria-label="Send question"
              >
                {asking ? (
                  <Loader2 size={19} className="spin" />
                ) : (
                  <Send size={19} />
                )}
              </button>
            </div>
          </form>

          {!asking && relatedQuestions.length > 0 && (
            <div className="document-related">
              <h4>Explore further</h4>

              <div className="document-related-list">
                {relatedQuestions.map((q, index) => (
                  <button
                    key={index}
                    className="document-related-item"
                    onClick={() => handleAsk(q)}
                    disabled={asking}
                  >
                    <span>{q}</span>
                    <Send size={15} />
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
