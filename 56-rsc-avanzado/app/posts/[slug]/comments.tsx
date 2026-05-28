import { getComments } from "@/lib/data";
import CommentList from "@/components/CommentList";

export default async function CommentsSection({
  postSlug,
}: {
  postSlug: string;
}) {
  const comments = await getComments(postSlug);

  return <CommentList comments={comments} postSlug={postSlug} />;
}
