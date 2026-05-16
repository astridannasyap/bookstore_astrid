export default function Testimonial() {
  const testimonials = [
    {
      id: 1,
      quote: "Bookstore adalah tempat terbaik untuk menemukan buku-buku berkualitas dengan harga terjangkau. Pengalaman berbelanja yang luar biasa dengan koleksi lengkap dan pelayanan yang memuaskan.",
      name: "Astrid Permatasari",
      role: "Book Lover",
      image: "https://flowbite.s3.amazonaws.com/blocks/marketing-ui/avatars/michael-gouch.png"
    },
    {
      id: 2,
      quote: "Koleksi buku yang sangat lengkap dan harga kompetitif. Saya selalu merekomendasikan bookstore ini kepada teman-teman saya yang juga pecinta buku.",
      name: "Budi Santoso",
      role: "Pembaca Aktif",
      image: "https://flowbite.s3.amazonaws.com/blocks/marketing-ui/avatars/bonnie-green.png"
    },
  ];

  return (
    <section className="bg-light py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold text-dark mb-3">Testimoni Pelanggan</h2>
          <p className="text-muted">Apa kata pelanggan kami tentang layanan dan koleksi buku kami</p>
        </div>
        
        <div className="row g-4">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="col-md-6 col-lg-6">
              <div className="card h-100 border-0 shadow-sm hover-shadow" style={{ transition: 'box-shadow 0.3s ease' }}>
                <div className="card-body d-flex flex-column">
                  <svg
                    className="mb-3 text-primary opacity-25"
                    width="32"
                    height="32"
                    viewBox="0 0 24 27"
                    fill="currentColor"
                  >
                    <path d="M14.017 18L14.017 10.609C14.017 4.905 17.748 1.039 23 0L23.995 2.151C21.563 3.068 20 5.789 20 8H24V18H14.017ZM0 18V10.609C0 4.905 3.748 1.038 9 0L9.996 2.151C7.563 3.068 6 5.789 6 8H9.983L9.983 18L0 18Z" />
                  </svg>
                  
                  <blockquote className="blockquote mb-4 flex-grow-1">
                    <p className="text-dark mb-0">
                      "{testimonial.quote}"
                    </p>
                  </blockquote>
                  
                  <div className="d-flex align-items-center gap-3 mt-auto pt-3 border-top">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="rounded-circle"
                      width="48"
                      height="48"
                    />
                    <div>
                      <p className="mb-0 fw-bold text-dark">{testimonial.name}</p>
                      <p className="mb-0 text-muted small">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}