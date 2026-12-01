
import { Star, MessageCircle } from "lucide-react";
import "./Reviews.css";

const reviews = [
  {
    name: "Jaya Kumari",
    initial: "J",
    rating: 5,
    review:
      "Punam Mam provides excellent counselling and therapy. During a simple conversation, Mam made me feel so positive and confident that I started feeling better. She also gave me some homework, which I followed exactly as she suggested. Today, I feel much better, happier and more positive. Her way of counselling, friendly behaviour and positive approach are truly amazing. Thank you so much, Punam Mam, for your valuable guidance and support. 🙏❤️",
    time: "Google Review",
  },
  {
    name: "Akash Kumar Sharma",
    initial: "A",
    rating: 5,
    review:
      "Punam Kumari Ma’am offers truly exceptional counselling. I reached out to her during a challenging period in my life when I felt completely directionless. Her insightful guidance, empathy, and positive approach were instrumental in helping me recover. Following her advice has made me feel significantly better and far more confident today. Thank you sincerely, Punam Ma’am, for your invaluable support.",
    time: "Google Review",
  },
  {
    name: "Nikhil Goswami",
    initial: "N",
    rating: 5,
    review:
      "Man Ki Baat Mental Health & Wellness Centre is a wonderful place for mental health support and counselling. The centre looks welcoming and professional. Mental health awareness and emotional well-being are extremely important, and it's great to see such initiatives dedicated to helping people. Highly recommended!",
    time: "Google Review",
  },
  {
    name: "Abhishek Singh",
    initial: "A",
    rating: 5,
    review:
      "Very professional and supportive counsellor. The environment is welcoming, and the guidance is helpful. Highly recommended for anyone looking for mental health support.",
    time: "Google Review",
  },
  {
    name: "Shivam Dubey",
    initial: "S",
    rating: 4,
    review:
      "A wonderful place for mental health and emotional well-being. The counsellor is very supportive, patient and understanding. Really appreciate the guidance and positive approach.",
    time: "Google Review",
  },
  {
    name: "Utsav Kumar",
    initial: "U",
    rating: 4,
    review:
      "I had a good experience with Man Ki Baat Mental Health & Wellness. The interaction was positive, and I appreciate the effort, understanding, and support provided. The approach was thoughtful and helpful, creating a comfortable environment to express concerns. Overall, it was a good experience, and I appreciate the services offered. Wishing them continued success!",
    time: "Google Review",
  },
];

function Reviews() {
  return (
    <section className="reviews-section" id="reviews">
      <div className="reviews-container">
        <div className="reviews-header">
          <div className="reviews-title-block">
            <div className="reviews-eyebrow">
              <span />
              CLIENT FEEDBACK
            </div>

            <h2>
              Words that reflect <span>trust and care.</span>
            </h2>

            <p className="reviews-subtitle">
              Every person's experience is different. We value respectful
              conversations, thoughtful guidance and a supportive environment.
            </p>
          </div>

          <div className="reviews-summary">
            <div className="reviews-summary-icon">
              <MessageCircle size={27} />
            </div>

            <div>
              <h3>Every voice matters</h3>
              <p>
                Your feedback helps us continue improving the support we offer.
              </p>
            </div>
          </div>
        </div>

        <div className="reviews-grid">
          {reviews.map((item, index) => (
            <article className="review-card" key={`${item.name}-${index}`}>
              <div className="review-card-top">
                <div
                  className="review-stars"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={17}
                      fill={star <= item.rating ? "currentColor" : "none"}
                      strokeWidth={1.5}
                    />
                  ))}
                </div>

                <span className="review-label">GOOGLE REVIEW</span>
              </div>

              <p className="review-quote">"{item.review}"</p>

              <div className="review-author">
                <div className="review-avatar">{item.initial}</div>

                <div className="review-author-info">
                  <h3>{item.name}</h3>
                  <span>{item.time}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="reviews-google-cta">
          <a
            href="https://www.google.com/maps/place/Man+ki+baat+Mental+Health+%26+Wellness+Centre+(Counselor+%26+Therapist)/@22.5032857,88.360964,16.92z/data=!4m8!3m7!1s0x3a02713394369abb:0x155cc1f01fa5450!8m2!3d22.5033875!4d88.3609381!9m1!1b1!16s%2Fg%2F11yvpwrfcc!17m2!4m1!1e3?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="reviews-google-btn"
          >
            <svg
              className="reviews-google-icon"
              viewBox="0 0 24 24"
              width="18"
              height="18"
              aria-hidden="true"
            >
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98Z"
              />
            </svg>

            <span>Read all reviews on Google</span>
          </a>
        </div>

        <p className="reviews-disclaimer">
          Customer reviews and ratings are displayed as provided.
          Visit our Google Business Profile to explore more reviews.
        </p>
      </div>
    </section>
  );
}

export default Reviews;
