import { useState } from "react";
import axios from "axios";

function SocialPostGenerator() {

  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("linkedin");
  const [post, setPost] = useState("");

  const generatePost = async () => {

    const res = await axios.post(
      "http://localhost:5000/api/social/generate-post",
      { topic, platform }
    );

    setPost(res.data.post);
  };

  return (

    <div>

      <h2>AI Social Media Post Generator</h2>

      <input
        type="text"
        placeholder="Enter topic..."
        value={topic}
        onChange={(e)=>setTopic(e.target.value)}
      />

      <select
        value={platform}
        onChange={(e)=>setPlatform(e.target.value)}
      >
        <option value="linkedin">LinkedIn</option>
        <option value="instagram">Instagram</option>
        <option value="twitter">Twitter</option>
      </select>

      <button onClick={generatePost}>
        Generate Post
      </button>

      <pre>{post}</pre>

    </div>

  );
}

export default SocialPostGenerator;