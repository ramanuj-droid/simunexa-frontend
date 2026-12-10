
"use client";

import { useState, type FormEvent } from "react";
import { Mail, MessageSquare, Send } from "lucide-react";

import Header from "../components/Header";
import Footer from "../components/Footer";

import "./contact.scss";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Connect your contact API here.
    setSubmitted(true);
  };

  return (
    <>
      <Header />

      <main className="contact-page">
        <section className="contact-intro">
          <div className="contact-container">
            <span className="contact-eyebrow">GET IN TOUCH</span>

            <h1>
              Let's Start a <span>Conversation.</span>
            </h1>

            <p>
              Have a question about SimuNexa, our engineering tools,
              simulations, or platform features? We'd love to hear from you.
              Send us a message and our team will get back to you.
            </p>
          </div>
        </section>

        <section className="contact-content">
          <div className="contact-container">
            <div className="contact-form-wrapper">
              <div className="contact-form-heading">
                <div className="contact-heading-icon">
                  <MessageSquare size={24} />
                </div>

                <div>
                  <h2>Send Us a Message</h2>
                  <p>
                    Fill in the details below and we'll be happy to assist you.
                  </p>
                </div>
              </div>

              {submitted ? (
                <div className="contact-success">
                  <div className="contact-success__icon">
                    <Mail size={30} />
                  </div>

                  <h3>Form submitted locally</h3>

                  <p>
                    The form interface is working, but it is not connected
                    to the backend yet. Connect the contact API to send
                    your message to the SimuNexa team.
                  </p>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  className="contact-form"
                  onSubmit={handleSubmit}
                >
                  <div className="contact-form__row">
                    <div className="contact-field">
                      <label htmlFor="contact-name">Full Name</label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>

                    <div className="contact-field">
                      <label htmlFor="contact-email">Email Address</label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        placeholder="Enter your email address"
                        required
                      />
                    </div>
                  </div>

                  <div className="contact-form__row">
                    <div className="contact-field">
                      <label htmlFor="contact-phone">Phone Number</label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        placeholder="Enter your phone number"
                        required
                      />
                    </div>

                    <div className="contact-field">
                      <label htmlFor="contact-subject">Subject</label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        placeholder="What is your query about?"
                        required
                      />
                    </div>
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={6}
                      placeholder="Write your message here..."
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="contact-submit"
                  >
                    Send Message
                    <Send size={17} />
                  </button>

                  <p className="contact-form-note">
                    We appreciate your interest in SimuNexa.
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
