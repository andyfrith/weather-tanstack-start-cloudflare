import { type Media } from "@/data/attractions";

export default function Media({ media }: { media: Array<Media> }) {
  return (
    <div>
      <h1>Media</h1>
      {media.map((item) => (
        <div key={item.url}>
          {item.type === "image" && <img src={item.url} alt={item.altText} />}
        </div>
      ))}
      {/* <p>{JSON.stringify(media)}</p> */}
    </div>
  );
}
