import { useState } from "react";

function VideoEmbed() {
    const [videoId, setVideoId] = useState("dQw4w9WgXcQ");
    const [input, setInput] = useState("");

    const loadVideo = (e) => {
        e.preventDefault();
        // extract ID from a full URL or use raw ID
        const match = input.match(/(?:v=|youtu\.be\/)([\w-]{11})/);
        setVideoId(match ? match[1] : input.trim());
    };

    function MapEmbed({ query = "Kuala Lumpur" }) {
        return (
            <iframe
                title="map"
                width="100%"
                height="400"
                src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`}
                style={{ border: 0 }}
                loading="lazy"
            />
        );
    }

    return (
        <div>
            <form onSubmit={loadVideo}>
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Paste YouTube URL or video ID"
                />
                <button type="submit">Load</button>
            </form>

            <iframe
                width="560"
                height="315"
                src={`https://www.youtube.com/embed/${videoId}`}
                title="YouTube video"
                allowFullScreen
            />
        </div>
    );
}

export default VideoEmbed