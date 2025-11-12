import { ArrowLeftIcon, MicIcon } from "lucide-react";
import { useState, useRef } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router";
import api from "../lib/axios";

const CreatePage = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  // 🎙️ Speech recognition states
  const [isListening, setIsListening] = useState(false);
  const [activeField, setActiveField] = useState("content"); // track which field we're dictating into
  const recognitionRef = useRef(null);

  const navigate = useNavigate();

  // 🎧 Start speech recognition
  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      toast.error("Speech recognition not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0])
        .map((result) => result.transcript)
        .join("");

      console.log("Transcript:", transcript);

      // 🧠 Insert into whichever field is active
      if (activeField === "title") {
        setTitle(transcript);
      } else {
        setContent(transcript);
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
    recognitionRef.current = recognition;
    setIsListening(true);
    toast.success(`Listening started for ${activeField} 🎤`);
  };

  // 🛑 Stop speech recognition
  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      toast("Stopped listening");
    }
  };

  // 💾 Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      toast.error("All fields are required");
      return;
    }

    setLoading(true);
    try {
      await api.post("/notes", {
        title,
        content,
      });

      toast.success("Note created successfully!");
      navigate("/");
    } catch (error) {
      console.log("Error creating note", error);
      if (error.response?.status === 429) {
        toast.error("Slow down! You're creating notes too fast", {
          duration: 4000,
          icon: "💀",
        });
      } else {
        toast.error("Failed to create note");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Link to={"/"} className="btn btn-ghost mb-6">
            <ArrowLeftIcon className="size-5" />
            Back to Notes
          </Link>

          <div className="card bg-base-100">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-4">Create New Note</h2>

              <form onSubmit={handleSubmit}>
                {/* Title Field */}
                <div className="form-control mb-4 relative">
                  <label className="label flex justify-between items-center">
                    <span className="label-text">Title</span>
                    {activeField === "title" && isListening && (
                      <MicIcon className="text-red-500 animate-pulse" />
                    )}
                  </label>
                  <input
                    type="text"
                    placeholder="Note Title"
                    className="input input-bordered"
                    value={title}
                    onFocus={() => setActiveField("title")}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                {/* Content Field */}
                <div className="form-control mb-4 relative">
                  <label className="label flex justify-between items-center">
                    <span className="label-text">Content</span>
                    {activeField === "content" && isListening && (
                      <MicIcon className="text-red-500 animate-pulse" />
                    )}
                  </label>
                  <textarea
                    placeholder="Write your note here..."
                    className="textarea textarea-bordered h-32"
                    value={content}
                    onFocus={() => setActiveField("content")}
                    onChange={(e) => setContent(e.target.value)}
                  />

                  {/* Mic control button */}
                  <div className="mt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={isListening ? stopListening : startListening}
                      className={`btn ${
                        isListening ? "btn-error" : "btn-secondary"
                      }`}
                    >
                      {isListening ? "Stop Listening 🎙️" : "Start Speaking 🎤"}
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="card-actions justify-end">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? "Creating..." : "Create Note"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePage;

