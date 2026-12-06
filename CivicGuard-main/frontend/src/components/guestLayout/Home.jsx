import React, { useEffect } from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

const Home = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <>
      <style>{`
      * { box-sizing: border-box; }

      body {
        font-family: 'Inter', 'Segoe UI', sans-serif;
      }

      /* ---------- HERO ---------- */
      .hero {
        position: relative;
        background: linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%);
        color: white;
        padding: 160px 0 140px;
        overflow: hidden;
      }

      .hero::before {
        content: "";
        position: absolute;
        top: -50%;
        right: -20%;
        width: 600px;
        height: 600px;
        background: radial-gradient(circle, rgba(255, 0, 80, 0.35) 0%, transparent 70%);
        border-radius: 50%;
        animation: float 8s ease-in-out infinite;
      }

      .hero::after {
        content: "";
        position: absolute;
        bottom: -30%;
        left: -10%;
        width: 500px;
        height: 500px;
        background: radial-gradient(circle, rgba(255, 215, 0, 0.18) 0%, transparent 70%);
        border-radius: 50%;
        animation: float 10s ease-in-out infinite reverse;
      }

      @keyframes float {
        0%, 100% { transform: translateY(0) scale(1); }
        50% { transform: translateY(-30px) scale(1.05); }
      }

      .hero .container { position: relative; z-index: 2; }

      .hero-badge {
        display: inline-block;
        background: rgba(255,255,255,0.12);
        border: 1px solid rgba(255,255,255,0.25);
        padding: 8px 20px;
        border-radius: 50px;
        font-size: 13px;
        letter-spacing: 1.5px;
        text-transform: uppercase;
        margin-bottom: 25px;
        backdrop-filter: blur(8px);
      }

      .hero-title {
        font-size: 58px;
        font-weight: 800;
        line-height: 1.15;
        letter-spacing: -1.5px;
      }

      .hero-title .accent {
        background: linear-gradient(90deg, #ff4d6d, #ffd700);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .hero-text {
        font-size: 18px;
        margin: 25px auto;
        max-width: 680px;
        opacity: 0.85;
        line-height: 1.7;
      }

      .hero-buttons {
        display: flex;
        justify-content: center;
        gap: 16px;
        flex-wrap: wrap;
        margin-top: 35px;
      }

      .cta-btn {
        padding: 14px 34px;
        border-radius: 50px;
        font-size: 16px;
        font-weight: 600;
        background: linear-gradient(135deg, #ff4d6d, #ff0000);
        color: white !important;
        border: none;
        box-shadow: 0 8px 24px rgba(255, 0, 0, 0.35);
        transition: all 0.3s ease;
      }

      .cta-btn:hover {
        transform: translateY(-3px);
        box-shadow: 0 12px 32px rgba(255, 0, 0, 0.5);
      }

      .ghost-btn {
        padding: 14px 34px;
        border-radius: 50px;
        font-size: 16px;
        font-weight: 600;
        background: transparent;
        color: white !important;
        border: 2px solid rgba(255,255,255,0.4);
        transition: all 0.3s ease;
      }

      .ghost-btn:hover {
        background: rgba(255,255,255,0.1);
        border-color: white;
        transform: translateY(-3px);
      }

      /* ---------- STATS ---------- */
      .stats-strip {
        background: white;
        margin-top: -60px;
        position: relative;
        z-index: 5;
        border-radius: 20px;
        box-shadow: 0 20px 60px rgba(0,0,0,0.12);
        padding: 40px 20px;
      }

      .stat-item { text-align: center; padding: 10px; }

      .stat-number {
        font-size: 36px;
        font-weight: 800;
        color: #8b0000;
      }

      .stat-label {
        font-size: 14px;
        color: #6b7280;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin-top: 4px;
      }

      /* ---------- SECTIONS ---------- */
      .section { padding: 100px 0; }

      .section-tag {
        color: #ff0000;
        font-weight: 700;
        font-size: 13px;
        letter-spacing: 2px;
        text-transform: uppercase;
        display: block;
        margin-bottom: 12px;
      }

      .section-heading {
        font-size: 40px;
        font-weight: 800;
        letter-spacing: -0.8px;
        margin-bottom: 18px;
        color: #111827;
      }

      .section-sub {
        color: #6b7280;
        font-size: 17px;
        max-width: 620px;
        margin: 0 auto;
        line-height: 1.7;
      }

      /* ---------- FEATURE CARDS ---------- */
      .feature-card {
        border: 1px solid #eef0f3;
        border-radius: 20px;
        padding: 36px 28px;
        text-align: left;
        height: 100%;
        background: white;
        transition: all 0.35s ease;
      }

      .feature-card:hover {
        transform: translateY(-10px);
        box-shadow: 0 24px 50px rgba(0,0,0,0.1);
        border-color: transparent;
      }

      .feature-icon-wrap {
        width: 64px;
        height: 64px;
        border-radius: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 30px;
        margin-bottom: 22px;
        background: linear-gradient(135deg, #ffe1e6, #ffd7e0);
      }

      .feature-card h5 {
        font-weight: 700;
        font-size: 20px;
        color: #111827;
        margin-bottom: 12px;
      }

      .feature-card p {
        color: #6b7280;
        font-size: 15px;
        line-height: 1.65;
        margin: 0;
      }

      /* ---------- MISSION ---------- */
      .mission-section {
        background: linear-gradient(135deg, #111827, #1f2937);
        color: white;
        padding: 110px 0;
        position: relative;
        overflow: hidden;
      }

      .mission-section::before {
        content: "";
        position: absolute;
        top: 0; left: 0; right: 0; bottom: 0;
        background: radial-gradient(circle at 20% 30%, rgba(255,0,80,0.15), transparent 50%);
      }

      .mission-section .container { position: relative; z-index: 2; }

      .mission-heading {
        font-size: 40px;
        font-weight: 800;
        margin-bottom: 24px;
        letter-spacing: -0.8px;
      }

      .mission-text {
        font-size: 18px;
        line-height: 1.9;
        opacity: 0.85;
        max-width: 780px;
        margin: 0 auto;
      }

      .mission-highlight {
        color: #ff4d6d;
        font-weight: 600;
      }

      /* ---------- FINAL CTA ---------- */
      .final-cta {
        background: linear-gradient(135deg, #ff0000, #8b0000);
        border-radius: 28px;
        padding: 70px 40px;
        text-align: center;
        color: white;
        position: relative;
        overflow: hidden;
        box-shadow: 0 30px 70px rgba(139, 0, 0, 0.35);
      }

      .final-cta::before {
        content: "";
        position: absolute;
        top: -50%; right: -10%;
        width: 400px; height: 400px;
        background: radial-gradient(circle, rgba(255,215,0,0.25), transparent 70%);
        border-radius: 50%;
      }

      .final-cta h2 {
        font-size: 38px;
        font-weight: 800;
        letter-spacing: -0.8px;
        position: relative;
        z-index: 2;
      }

      .final-cta p {
        font-size: 17px;
        max-width: 580px;
        margin: 18px auto 30px;
        opacity: 0.92;
        position: relative;
        z-index: 2;
      }

      .white-btn {
        padding: 14px 40px;
        border-radius: 50px;
        font-size: 16px;
        font-weight: 700;
        background: white;
        color: #8b0000 !important;
        border: none;
        position: relative;
        z-index: 2;
        transition: all 0.3s ease;
      }

      .white-btn:hover {
        background: #ffd700;
        color: black !important;
        transform: translateY(-3px);
        box-shadow: 0 12px 30px rgba(0,0,0,0.25);
      }

      /* ---------- RESPONSIVE ---------- */
      @media (max-width: 768px) {
        .hero { padding: 120px 0 110px; }
        .hero-title { font-size: 36px; }
        .hero-text { font-size: 16px; }
        .section { padding: 70px 0; }
        .section-heading { font-size: 30px; }
        .stat-number { font-size: 28px; }
        .final-cta { padding: 50px 24px; }
        .final-cta h2 { font-size: 28px; }
      }
      `}</style>

      {/* ================= HERO ================= */}
      <section className="hero">
        <Container>
          <div className="text-center">
            <span className="hero-badge" data-aos="fade-down">
              🛡 Trusted Emergency Response Platform
            </span>

            <h1 className="hero-title" data-aos="fade-down" data-aos-delay="100">
              Your Safety, <span className="accent">Powered by Technology</span>
            </h1>

            <p className="hero-text" data-aos="fade-up" data-aos-delay="200">
              Your safety should never depend on luck. CivicGuard empowers users
              to quickly alert trusted contacts and authorities during emergency
              situations using modern technology.
            </p>

            <div className="hero-buttons" data-aos="zoom-in" data-aos-delay="300">
              <Button as={NavLink} to="/register" className="cta-btn">
                Get Started Free
              </Button>
              <Button as={NavLink} to="/login" className="ghost-btn">
                Sign In
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* ================= STATS STRIP ================= */}
      <Container>
        <div className="stats-strip" data-aos="fade-up">
          <Row>
            <Col xs={6} md={3}>
              <div className="stat-item">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Always Available</div>
              </div>
            </Col>
            <Col xs={6} md={3}>
              <div className="stat-item">
                <div className="stat-number">&lt; 5s</div>
                <div className="stat-label">Alert Delivery</div>
              </div>
            </Col>
            <Col xs={6} md={3}>
              <div className="stat-item">
                <div className="stat-number">100%</div>
                <div className="stat-label">Secure</div>
              </div>
            </Col>
            <Col xs={6} md={3}>
              <div className="stat-item">
                <div className="stat-number">Free</div>
                <div className="stat-label">For Everyone</div>
              </div>
            </Col>
          </Row>
        </div>
      </Container>

      {/* ================= WHY CIVICGUARD ================= */}
      <section className="section">
        <Container>
          <div className="text-center mb-5">
            <span className="section-tag" data-aos="fade-up">Why Choose Us</span>
            <h2 className="section-heading" data-aos="fade-up">
              Built for Real Emergencies
            </h2>
            <p className="section-sub" data-aos="fade-up" data-aos-delay="100">
              Three core pillars that make CivicGuard the most reliable
              personal safety companion.
            </p>
          </div>

          <Row className="g-4">
            <Col md={4} data-aos="fade-up">
              <Card className="feature-card">
                <div className="feature-icon-wrap">🛡️</div>
                <h5>Personal Safety</h5>
                <p>
                  CivicGuard focuses on protecting individuals by providing a
                  reliable platform to request help during dangerous
                  situations.
                </p>
              </Card>
            </Col>

            <Col md={4} data-aos="fade-up" data-aos-delay="150">
              <Card className="feature-card">
                <div className="feature-icon-wrap">⚡</div>
                <h5>Fast Emergency Response</h5>
                <p>
                  The system ensures that alerts reach the right people quickly
                  so help can arrive without delay.
                </p>
              </Card>
            </Col>

            <Col md={4} data-aos="fade-up" data-aos-delay="300">
              <Card className="feature-card">
                <div className="feature-icon-wrap">🌐</div>
                <h5>Technology for Safety</h5>
                <p>
                  CivicGuard uses modern web technologies to build a smarter
                  and more connected safety ecosystem.
                </p>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ================= MISSION ================= */}
      <section className="mission-section">
        <Container>
          <div className="text-center">
            <span className="section-tag" data-aos="fade-up" style={{ color: "#ff4d6d" }}>
              Our Mission
            </span>
            <h2 className="mission-heading" data-aos="fade-up">
              Connecting People, Technology & Emergency Services
            </h2>
            <p className="mission-text" data-aos="fade-up" data-aos-delay="100">
              Our mission is to create a safer environment by connecting
              people, technology, and emergency services. CivicGuard helps
              individuals quickly notify trusted contacts and authorities
              during critical situations — <span className="mission-highlight">improving response time and potentially saving lives.</span>
            </p>
          </div>
        </Container>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="section">
        <Container>
          <div className="final-cta" data-aos="zoom-in">
            <h2>Safety Starts With Awareness</h2>
            <p>
              Join CivicGuard and take a step towards a smarter emergency
              response system. Your safety and your loved ones' safety matter.
            </p>
            <Button as={NavLink} to="/register" className="white-btn">
              Create Your Free Account
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Home;