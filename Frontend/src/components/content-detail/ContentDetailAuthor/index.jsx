import Image from "next/image";
import ContentDetailContainer from "../ContentDetailContainer";
import "./_content-detail-author.scss";

const DEFAULT_SECTION_TITLE = "About The Author";

/**
 * @param {Record<string, unknown> | null | undefined} raw
 */
export function normalizeAuthorData(raw) {
  if (!raw || typeof raw !== "object") return null;

  const name =
    (typeof raw.name === "string" && raw.name.trim()) ||
    (typeof raw.authorName === "string" && raw.authorName.trim()) ||
    "";
  const role =
    (typeof raw.role === "string" && raw.role.trim()) ||
    (typeof raw.title === "string" && raw.title.trim()) ||
    (typeof raw.jobTitle === "string" && raw.jobTitle.trim()) ||
    "";
  const bio =
    (typeof raw.bio === "string" && raw.bio.trim()) ||
    (typeof raw.description === "string" && raw.description.trim()) ||
    "";
  const image =
    (typeof raw.image === "string" && raw.image.trim()) ||
    (typeof raw.photo === "string" && raw.photo.trim()) ||
    (typeof raw.avatar === "string" && raw.avatar.trim()) ||
    "";
  const imageAlt =
    (typeof raw.imageAlt === "string" && raw.imageAlt.trim()) ||
    name ||
    "";
  const sectionTitle =
    (typeof raw.sectionTitle === "string" && raw.sectionTitle.trim()) ||
    DEFAULT_SECTION_TITLE;

  if (!name && !bio && !image) return null;

  return {
    sectionTitle,
    name,
    role,
    bio,
    image,
    imageAlt,
  };
}

const BLOG_AUTHOR_BLOCK_TYPE = "blog.author-section";

/**
 * @param {Array<{ type?: string, data?: unknown }> | null | undefined} blocks
 */
export function getAuthorFromBlocks(blocks) {
  if (!Array.isArray(blocks)) return null;

  for (const block of blocks) {
    if (block?.type === BLOG_AUTHOR_BLOCK_TYPE && block.data) {
      const author = normalizeAuthorData(block.data);
      if (author?.name) return author;
    }
  }

  return null;
}

/**
 * @param {Record<string, unknown> | null | undefined} post
 */
export function getAuthorFromPost(post) {
  if (!post || typeof post !== "object") return null;

  if (post.authorProfile && typeof post.authorProfile === "object") {
    const fromProfile = normalizeAuthorData(post.authorProfile);
    if (fromProfile?.name) return fromProfile;
  }

  const fromBlocks = getAuthorFromBlocks(post.blocks);
  if (fromBlocks) return fromBlocks;

  if (post.author && typeof post.author === "object") {
    const fromAuthor = normalizeAuthorData(post.author);
    if (fromAuthor?.name) return fromAuthor;
  }

  const hasFlatAuthorFields =
    post.authorName ||
    post.authorBio ||
    post.authorImage ||
    post.authorRole;

  if (!hasFlatAuthorFields) return null;

  return normalizeAuthorData({
    sectionTitle: post.authorSectionTitle,
    name: post.authorName,
    role: post.authorRole,
    bio: post.authorBio,
    image: post.authorImage,
    imageAlt: post.authorImageAlt,
  });
}

export default function ContentDetailAuthor({ data, post }) {
  const author = normalizeAuthorData(data) ?? getAuthorFromPost(post);
  if (!author?.name) return null;

  return (
    <div className="content-detail-author" aria-label={author.sectionTitle}>
      <ContentDetailContainer>
        <div className="content-detail-author__card">
          <div className="content-detail-author__title">{author.sectionTitle}</div>

          <div className="content-detail-author__body">
            {author.image ? (
              <div className="content-detail-author__media">
                <Image
                  src={author.image}
                  alt={author.imageAlt || author.name}
                  width={280}
                  height={280}
                  className="content-detail-author__photo"
                  sizes="(max-width: 767px) 120px, 280px"
                />
              </div>
            ) : null}

            <div className="content-detail-author__content">
              <div className="content-detail-author__name">{author.name}</div>
              {author.role ? (
                <div className="content-detail-author__role">{author.role}</div>
              ) : null}
              {author.bio ? (
                <div className="content-detail-author__bio">{author.bio}</div>
              ) : null}
            </div>
          </div>
        </div>
      </ContentDetailContainer>
    </div>
  );
}
