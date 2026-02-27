export default function Tags({ tags }: { tags: Array<string> }) {
  return (
    <div>
      {/* <h1>Tags</h1> */}
      {tags.map((tag) => tag.charAt(0).toUpperCase() + tag.slice(1)).join(", ")}
    </div>
  );
}
