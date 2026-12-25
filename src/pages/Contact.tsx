import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { images } from "../data/images";
import { siteConfig } from "../data/config";
import { BookingInquiryForm, InquiryNote } from "../components/Forms";
import { ImageHero, SectionHeading, TextLink } from "../components/ui";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Contact() {
  usePageMeta("Contact & Booking Inquiries");
  const [params] = useSearchParams();
  const [tab, setTab] = useState(
    params.has("package") || params.has("destination") ? "booking" : "contact",
  );
  return (
    <>
      <ImageHero
        image={images.beach}
        eyebrow="Every journey starts with a hello"
        title="Let's talk about somewhere new."
        description="A place you've always dreamed of. A little idea waiting to grow. We'd love to hear it."
      />
      <section className="section">
        <div className="container contact-layout">
          <aside className="contact-details">
            <p className="eyebrow">A conversation, not a commitment</p>
            <h2>
              A little hello.
              <br />
              <em>A world of possibilities.</em>
            </h2>
            <p>
              This is a frontend-only template. Contact details are placeholders
              and messages are not sent.
            </p>
            <div className="contact-item">
              <Mail size={21} />
              <div>
                <h3>Drop us a line</h3>
                <p>{siteConfig.email}</p>
              </div>
            </div>
            <div className="contact-item">
              <Phone size={21} />
              <div>
                <h3>A friendly voice</h3>
                <p>
                  {siteConfig.phone} <small>(sample)</small>
                </p>
              </div>
            </div>
            <div className="contact-item">
              <MapPin size={21} />
              <div>
                <h3>Our imagined home</h3>
                <p>{siteConfig.address}</p>
              </div>
            </div>
            <div className="contact-item">
              <Clock3 size={21} />
              <div>
                <h3>Here for your daydreams</h3>
                <p>
                  Monday - Friday: 9:00 AM - 6:00 PM
                  <br />
                  Saturday: 10:00 AM - 2:00 PM
                  <br />
                  Sunday: out exploring
                  <br />
                  <small>Sample hours, London time</small>
                </p>
              </div>
            </div>
            <TextLink to="/testimonials">A few helpful answers first?</TextLink>
          </aside>
          <div className="contact-form-panel">
            <div
              className="underline-tabs"
              role="tablist"
              aria-label="Inquiry type"
            >
              <button
                role="tab"
                aria-selected={tab === "contact"}
                onClick={() => setTab("contact")}
              >
                Say Hello
              </button>
              <button
                role="tab"
                aria-selected={tab === "booking"}
                onClick={() => setTab("booking")}
              >
                Plan a Journey
                <ArrowRight size={15} />
              </button>
            </div>
            <SectionHeading
              title={
                tab === "booking"
                  ? "Tell us what you are dreaming of."
                  : "What is on your mind?"
              }
              description={
                params.get("consultant")
                  ? `For ${params.get("consultant")}, a sample travel consultant.`
                  : "Try the form. No real message, booking, or personal information is sent."
              }
            />
            <BookingInquiryForm
              key={tab}
              mode={tab === "booking" ? "booking" : "contact"}
              initialDestination={params.get("destination") || ""}
              initialPackage={params.get("package") || ""}
            />
            <InquiryNote />
          </div>
        </div>
      </section>
    </>
  );
}
