import { Meta, Title } from '@solidjs/meta';
import { useParams } from '@solidjs/router';
import { getPost } from '~/lib/posts';

export default function Post() {
  const params = useParams();
  const post = getPost(params.slug);
  return (
    <>
      <Title>{post.title}</Title>
      <Meta name="description" content={post.description} />
<main id="main">
    <article class="post">
      <header class="post-head">
        <div class="container post-narrow">
          <p class="kicker">The Avenue Letter &middot; Merrow &amp; Lisle</p>
          <h1>{post.title}</h1>
          <p class="post-meta"><span>From Greenwich Avenue</span><span>{post.date}</span></p>
        </div>
      </header>

      <div class="container post-wide">
        <figure class="window post-lead">
          <img src={post.cover} width="1200" height="800" alt={post.alt} />
        </figure>
      </div>

      <div class="container post-narrow">
        <div class="post-body" innerHTML={post.content} />

        <p class="post-back"><a class="link-arrow" href="/blog/">Back to the Journal</a></p>
      </div>
    </article>
  </main>
    </>
  );
}
