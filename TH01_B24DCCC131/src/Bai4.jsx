import React, { useState } from 'react';

function Post({ text, defaultLike = 0, defaultDislike = 0 }) {
  const [like, setLike] = useState(defaultLike);
  const [dislike, setDislike] = useState(defaultDislike);
  return (
    <div style={{ border: '1px solid #888', margin: '20px 0', padding: 16, background: '#fff' }}>
      <div style={{ fontSize: 20, marginBottom: 16 }}>{text}</div>
      <button onClick={() => setLike(like + 1)} style={{ fontSize: 18, marginRight: 8 }}>👍</button>
      <span style={{ marginRight: 16, fontSize: 18 }}>{like}</span>
      <button onClick={() => setDislike(dislike + 1)} style={{ fontSize: 18, marginRight: 8 }}>👎</button>
      <span style={{ fontSize: 18 }}>{dislike}</span>
    </div>
  );
}

function LikeDislikeList() {
  return (
    <div style={{ marginTop: 32 }}>
      <h2>Bài 4: Like/Dislike Post</h2>
      <Post text="Học ReactJS có khó không?" defaultLike={0} defaultDislike={0} />
      <Post text="Props và State là gì?" defaultLike={0} defaultDislike={0} />
      <Post text="Lập trình web có vui không?" defaultLike={0} defaultDislike={0} />
    </div>
  );
}

export default LikeDislikeList;
