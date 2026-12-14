// Back / Share row, course title, short description and cover image.
// Lives in the LEFT column, above the tabs.
import { useNavigate } from "react-router-dom";

interface CourseHeaderProps {
  title: string;
  description: string;
  image: string;
}

export default function CourseHeader({ title, description, image }: CourseHeaderProps) {
  const navigate = useNavigate();

  // Uses the native Web Share API when available (mobile); otherwise copies the link.
  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title, url });
    } else {
      await navigator.clipboard.writeText(url);
      alert("Link copied");
    }
  };

  return (
    <section>
      <div className="course-header__bar">
        <button className="link-btn link-btn--back" onClick={() => navigate(-1)}>
          <img src="/images/Arrow Left.svg" alt="" />
          <span>Back</span>
        </button>
        <button className="link-btn link-btn--share" onClick={handleShare}>
          <span>Share</span>
          <img src="/images/share-08.svg" alt="" />
        </button>
      </div>

      <h1 className="course-header__title">{title}</h1>
      <p className="course-header__desc">{description}</p>

      {/* alt="" because the picture is decorative; the title already describes the course */}
      <img className="course-header__cover" src={image} alt="" />
    </section>
  );
}
