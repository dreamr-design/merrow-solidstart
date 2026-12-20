import { Meta, Title } from '@solidjs/meta';
import PostList from '~/components/PostList';
import { listPage } from '~/lib/posts';

export default function Blog() {
  return (
    <>
      <Title>{"The Avenue Letter | Merrow & Lisle Private Real Estate"}</Title>
      <Meta name="description" content={"Notes from the six principals of Merrow & Lisle on private treaty sales, pricing, estates, waterfront houses and the Gold Coast market, written from Greenwich Avenue."} />
      <PostList {...listPage(1)} />
    </>
  );
}
