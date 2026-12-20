export default function Page() {
  return (
    <>
      <section className="page-heading">
        <h1>About Me</h1>
      </section>
      <section
        aria-labelledby="about-title"
        className="section about-grid"
        id="about"
      >
        <div className="profile-column">
          <img
            alt="Ning Tang at Fudan University on graduation day"
            className="profile-photo"
            height="924"
            src="/assets/profile-graduation.jpg"
            width="920"
          />
          <h2 id="about-title">
            Ning Tang <span lang="zh-CN">唐宁</span>
          </h2>
        </div>
        <div className="about-copy">
          <p>
            I’m <strong>Ning Tang (唐宁)</strong>, an MPhil student in
            Computational Media and Arts at{" "}
            <a href="https://www.hkust-gz.edu.cn/">
              The Hong Kong University of Science and Technology (Guangzhou)
            </a>
            , supervised by{" "}
            <a href="https://cislab.hkust-gz.edu.cn/members/zeyu-wang/">
              Dr. Zeyu Wang
            </a>{" "}
            at <a href="https://cislab.hkust-gz.edu.cn/">CIS Lab</a>. I hold a
            bachelor’s degree in Computer Science and Technology from{" "}
            <a href="https://www.fudan.edu.cn/en">Fudan University</a>.
          </p>
          <p>
            Previously, I worked as an AIGC algorithm intern at{" "}
            <a href="https://factory.miguocomics.com/">MIGUO AI</a>.
          </p>
          <div className="contact-links">
            <a
              className="text-link"
              href="mailto:ntang745@connect.hkust-gz.edu.cn"
            >
              Email
            </a>
            <a className="text-link" href="https://github.com/aaaaaaaaaaaxi">
              GitHub
            </a>
            <a className="text-link" href="https://space.bilibili.com/33377739">
              Bilibili
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
