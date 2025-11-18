import React, { useState } from 'react';
import './FAQSection.css';

const FAQSection = () => {
  const [openItem, setOpenItem] = useState('q1'); // First item open by default

  const faqData = [
    {
      id: 'q1',
      question: 'How does the Spotify Premium trial work?',
      answer: (
        <>
          <p>If you've never had Premium before, you may be eligible for a free (or reduced rate) trial.</p>
          <p>For trials, you'll still need to enter a valid payment method to sign up. We'll use this to confirm your country or region and take payments if you want to keep Premium after the offer ends.</p>
          <p>We'll send you a reminder 7 days before your trial ends. Country restrictions and Terms apply.</p>
        </>
      )
    },
    {
      id: 'q2',
      question: 'How do I cancel my Premium plan?',
      answer: (
        <p>You can cancel your Premium subscription at any time by going to your account settings and selecting "Change plan" or "Cancel Premium." Your account will switch to the free plan at the end of your current billing cycle.</p>
      )
    },
    {
      id: 'q3',
      question: 'How does the Premium Duo plan work?',
      answer: (
        <p>Premium Duo gives you 2 separate Premium accounts under one subscription at a reduced price. Both account holders must live at the same address.</p>
      )
    },
    {
      id: 'q4',
      question: 'How does the Premium Family plan work?',
      answer: (
        <p>Premium Family lets you have up to 6 separate Premium accounts for family members living at the same address. It includes parental controls for explicit content and one monthly bill.</p>
      )
    },
    {
      id: 'q5',
      question: 'How does the Premium Student Plan work?',
      answer: (
        <p>The Premium Student Plan offers a discounted rate for eligible students. Verification through a third-party service is required, and you must re-verify every 12 months to continue the discount.</p>
      )
    },
    {
      id: 'q6',
      question: 'How much is Spotify Premium in India?',
      answer: (
        <>
          <p>Spotify Premium pricing in India varies depending on the plan:</p>
          <ul>
            <li>Individual – ₹139/month</li>
            <li>Duo – ₹179/month</li>
            <li>Family – ₹229/month</li>
            <li>Student – ₹66/month (discounted)</li>
          </ul>
          <p>Prices are subject to change. Check the Spotify pricing page for the latest offers.</p>
        </>
      )
    }
  ];

  const toggleItem = (itemId) => {
    setOpenItem(openItem === itemId ? null : itemId);
  };

  return (
    <section className="faq-section">
      <div className="faq-container">
        <h2 className="faq-title">Questions?</h2>
        <div className="faq-subtitle">
          <p>We've got answers.</p>
          <p>
            Find more answers on our{' '}
            <a href="#" className="support-link">Support site</a>.
          </p>
        </div>

        <div className="faq-accordion">
          {faqData.map((item) => (
            <div key={item.id} className="faq-item">
              <button
                className={`faq-question ${openItem === item.id ? 'active' : ''}`}
                onClick={() => toggleItem(item.id)}
                aria-expanded={openItem === item.id}
              >
                <span>{item.question}</span>
                <div className="faq-icon">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                  >
                    <path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8z"/>
                    <path d={openItem === item.id 
                      ? "M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8z"
                      : "M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"
                    }/>
                  </svg>
                </div>
              </button>
              
              <div className={`faq-answer ${openItem === item.id ? 'active' : ''}`}>
                <div className="faq-answer-content">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;