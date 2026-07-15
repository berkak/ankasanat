export default function BlogFaqList({ faqs }) {
  return (
    <div className="blog-article__faq-list">
      {faqs.map((faq, index) => (
        <div key={index} className="blog-article__faq-item">
          <h3 className="blog-article__faq-question">{faq.question}</h3>
          <p className="blog-article__faq-answer">{faq.answer}</p>
        </div>
      ))}
    </div>
  )
}
