
"use client";

import { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMapEvents,
} from "react-leaflet";

const spots = [
  {
    name: "東大寺",
    position: [34.6892, 135.8398] as [number, number],
    description: "大仏が見守る、奈良を代表する場所",
    image: "/images/todai-ji.jpg",
  },
  {
    name: "春日大社",
    position: [34.6814, 135.8481] as [number, number],
    description: "朱色の社殿と、静かな森の風景",
    image: "/images/kasuga.jpg",
  },
  {
    name: "ならまち",
    position: [34.675, 135.830] as [number, number],
    description: "古い町家が残る、風情ある町並み",
    image: "/images/naramachi.jpg",
  },
];

type PhotoPost = {
  id: number;
  spot: string;
  comment: string;
  image: string;
};

function MapClickHandler({
  onMapClick,
}: {
  onMapClick: (lat: number, lng: number) => void;
}) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });

  return null;
}
export default function NaraMap() {
  const [visited, setVisited] = useState<string[]>([]);
  const [clickedPosition, setClickedPosition] = useState<[number, number] | null>(null);
  const [loaded, setLoaded] = useState(false);

  const [selectedSpot, setSelectedSpot] = useState("東大寺");
  const [customSpot, setCustomSpot] = useState("");
  const [comment, setComment] = useState("");
  const [photo, setPhoto] = useState("");
  const [posts, setPosts] = useState<PhotoPost[]>([]);

  useEffect(() => {
    try {
      const savedVisited = localStorage.getItem("nara-visited-spots");
      const savedPosts = localStorage.getItem("nara-photo-posts");

      if (savedVisited) {
        const parsed = JSON.parse(savedVisited);
        if (
          Array.isArray(parsed) &&
          parsed.every((item) => typeof item === "string")
        ) {
          setVisited(parsed);
        }
      }

      if (savedPosts) {
        const parsed = JSON.parse(savedPosts);
        if (Array.isArray(parsed)) {
          setPosts(parsed);
        }
      }
    } catch {
      console.error("保存データを読み込めませんでした");
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(
        "nara-visited-spots",
        JSON.stringify(visited)
      );
      localStorage.setItem(
        "nara-photo-posts",
        JSON.stringify(posts)
      );
    }
  }, [visited, posts, loaded]);

  function toggleVisited(name: string) {
    setVisited((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name]
    );
  }

  function handlePhotoChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("画像ファイルを選んでください");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("写真は2MB以下のものを選んでください");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setPhoto(reader.result as string);
    };

    reader.readAsDataURL(file);
  }

    function submitPost() {
  if (selectedSpot === "その他" && !customSpot.trim()) {
    alert("訪問した場所を入力してください");
    return;
  }

  if (!photo) {
    alert("写真を選んでください");
    return;
  }

  if (!comment.trim()) {
    alert("コメントを入力してください");
    return;
  }

  const newPost: PhotoPost = {
    id: Date.now(),
    spot: selectedSpot === "その他"
      ? customSpot.trim()
      : selectedSpot,
    comment: comment.trim(),
    image: photo,
  };

  setPosts((current) => [newPost, ...current]);
  setComment("");
  setPhoto("");
  setCustomSpot("");
  setSelectedSpot("東大寺");

  alert("写真を投稿しました！");
}

  return (
    <div>
      <div style={{ marginBottom: "12px", fontWeight: "bold" }}>
        訪問した場所：{visited.length} / {spots.length}
      </div>

      <MapContainer
        center={[34.6825, 135.8395]}
        zoom={15}
        minZoom={13}
        maxZoom={19}
        scrollWheelZoom={false}
        className="h-[450px] w-full rounded-2xl"
      >
       <TileLayer
  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
/>

<MapClickHandler
  onMapClick={(lat, lng) => {
    setClickedPosition([lat, lng]);
    setSelectedSpot("その他");
    setCustomSpot("地図で選択した場所");
  }}
/>

{clickedPosition && (
  <CircleMarker
    center={clickedPosition}
    radius={10}
    pathOptions={{
      color: "#7772B7",
      fillColor: "#A7A4D8",
      fillOpacity: 1,
    }}
  >
    <Popup>写真を投稿する場所</Popup>
  </CircleMarker>
)}

        {spots.map((spot) => (
          <CircleMarker
            key={spot.name}
            center={spot.position}
            radius={9}
            pathOptions={{
              color: visited.includes(spot.name) ? "#4B9B75" : "#7772B7",
              fillColor: visited.includes(spot.name) ? "#72C49A" : "#A7A4D8",
              fillOpacity: 1,
              weight: 2,
            }}
          >
            <Popup>
              <div style={{ width: "220px" }}>
                <img
                  src={spot.image}
                  alt={spot.name}
                  style={{
                    width: "100%",
                    height: "130px",
                    objectFit: "cover",
                    borderRadius: "8px",
                    marginBottom: "8px",
                  }}
                />

                <strong>{spot.name}</strong>
                <p>{spot.description}</p>
<button
  type="button"
  onClick={() => {
    setSelectedSpot(spot.name);
    setTimeout(() => {
      document
        .getElementById("photo-post-form")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }}
  style={{
    display: "block",
    width: "100%",
    padding: "12px",
    marginTop: "12px",
    marginBottom: "8px",
    borderRadius: "8px",
    border: "none",
    background: "#7772B7",
    color: "#FFFFFF",
    fontWeight: "bold",
    cursor: "pointer",
  }}
>
  📷 この場所の写真を投稿する
</button>

                <button
                  onClick={() => toggleVisited(spot.name)}
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "8px",
                    border: "none",
                    background: visited.includes(spot.name)
                      ? "#E9E7F4"
                      : "#A7A4D8",
                    color: visited.includes(spot.name)
                      ? "#55516F"
                      : "#FFFFFF",
                    cursor: "pointer",
                  }}
                >
                  {visited.includes(spot.name)
                    ? "✓ 訪問済み（取り消す）"
                    : "訪問済みにする"}
                </button>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>

      <section
  id="photo-post-form"
  style={{ marginTop: "32px" }}
>

        <h2 style={{ fontSize: "24px", fontWeight: "bold" }}>
          PHOTO JOURNEY
        </h2>
        <p style={{ marginTop: "8px", marginBottom: "20px" }}>
          奈良で見つけた景色を写真に残そう。
        </p>

        <div style={{ display: "grid", gap: "16px" }}>
          <label>
            訪問したスポット
            <select
              value={selectedSpot}
              onChange={(e) => setSelectedSpot(e.target.value)}
              style={{
                display: "block",
                width: "100%",
                padding: "12px",
                marginTop: "6px",
                border: "1px solid #ddd",
                borderRadius: "8px",
              }}
            >
              {spots.map((spot) => (
  <option key={spot.name} value={spot.name}>
    {spot.name}
  </option>
))}
<option value="その他">その他（自由に入力）</option>
            </select>
            {selectedSpot === "その他" && (
  <input
    type="text"
    value={customSpot}
    onChange={(e) => setCustomSpot(e.target.value)}
    placeholder="訪問した場所を入力してください"
    style={{
      display: "block",
      width: "100%",
      padding: "12px",
      marginTop: "10px",
      border: "1px solid #ddd",
      borderRadius: "8px",
    }}
  />
)}
          </label>

          <label>
            写真を選ぶ
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              style={{ display: "block", marginTop: "8px" }}
            />
          </label>

          {photo && (
            <img
              src={photo}
              alt="投稿する写真"
              style={{
                width: "100%",
                maxHeight: "260px",
                objectFit: "cover",
                borderRadius: "12px",
              }}
            />
          )}

          <label>
            写真についてのコメント
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="ここで見つけた景色や思い出を書いてください"
              rows={4}
              style={{
                display: "block",
                width: "100%",
                padding: "12px",
                marginTop: "6px",
                border: "1px solid #ddd",
                borderRadius: "8px",
              }}
            />
          </label>

          <button
            onClick={submitPost}
            style={{
              padding: "14px",
              borderRadius: "10px",
              border: "none",
              background: "#A7A4D8",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            写真を投稿する
          </button>
        </div>
      </section>

      <section style={{ marginTop: "40px" }}>
        <h2 style={{ fontSize: "22px", fontWeight: "bold" }}>
          MY PHOTO JOURNEY
        </h2>

        {posts.length === 0 ? (
          <p style={{ marginTop: "16px", color: "#777" }}>
            まだ写真が投稿されていません。
          </p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "16px",
              marginTop: "16px",
            }}
          >
            {posts.map((post) => (
              <article
                key={post.id}
                style={{
                  border: "1px solid #eee",
                  borderRadius: "12px",
                  overflow: "hidden",
                }}
              >
                <img
                  src={post.image}
                  alt={post.spot}
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover",
                  }}
                />
                <div style={{ padding: "12px" }}>
                  <strong>{post.spot}</strong>
                  <p style={{ marginTop: "8px" }}>{post.comment}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

