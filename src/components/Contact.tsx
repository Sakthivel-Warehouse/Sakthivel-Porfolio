import { useState, type FormEvent } from "react";
import { profile as p } from "../data/profile";
import { Mail, Phone, Linkedin, MapPin, Send } from "lucide-react";
const mail = "mailto:" + p.email;
export function Contact() {
  const [draft, setDraft] = useState(false);
  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body =
      String(data.get("message")) +
      "\n\n" +
      data.get("sender") +
      " <" +
      data.get("email") +
      ">";
    setDraft(true);
    location.href =
      mail +
      "?subject=" +
      encodeURIComponent(String(data.get("subject"))) +
      "&body=" +
      encodeURIComponent(body);
  }
  const contacts = [
    { label: "Email", Icon: Mail, value: p.email, url: mail },
    { label: "Phone", Icon: Phone, value: p.phone, url: "tel:" + p.phone },
    { label: "LinkedIn", Icon: Linkedin, value: p.name, url: p.linkedin },
    { label: "Location", Icon: MapPin, value: p.location, url: "" },
  ];
  return (
    <section id="contact">
      <h2>Let's Work Together</h2>
      <p className="intro">{p.contactIntro}</p>
      <div className="mx-auto grid max-w-[980px] gap-[26px] md:grid-cols-2 lg:gap-[52px]">
        <div className="addresses grid w-full gap-[17px]">
          {contacts.map(({ label, Icon, value, url }) => (
            <article key={label} className="gap-5 !py-[13px]">
              <Icon />
              <div className="min-w-0">
                {label}
                <br />
                {url ? (
                  <a
                    className="hover:underline"
                    href={url}
                    target={url === p.linkedin ? "_blank" : undefined}
                    rel="noopener noreferrer"
                  >
                    {value}
                  </a>
                ) : (
                  <span>{value}</span>
                )}
              </div>
            </article>
          ))}
        </div>
        <form
          className="m-0 grid grid-cols-1 content-start gap-[17.5px] rounded-[15px] border border-solid border-[#272727] p-5 sm:grid-cols-2 lg:p-[26px]"
          onSubmit={send}
        >
          <h3 className="col-span-full mb-[11px] leading-[22px]">
            Send a Message
          </h3>
          <input
            name="sender"
            autoComplete="name"
            aria-label="Your Name"
            placeholder="Your Name"
            required
          />
          <input
            name="email"
            type="email"
            autoComplete="email"
            aria-label="Your Email"
            placeholder="Your Email"
            required
          />
          <input
            className="col-span-full"
            name="subject"
            aria-label="Subject"
            placeholder="Subject"
            required
          />
          <textarea
            className="col-span-full h-[70px] resize-y"
            name="message"
            aria-label="Your Message"
            placeholder="Your Message"
            required
          />
          <button className="btn primary col-span-full">
            <Send />
            Send Message
          </button>
          {draft && (
            <small className="col-span-full" role="status">
              Finish sending in your email app or email {p.email} directly.
            </small>
          )}
        </form>
      </div>
    </section>
  );
}
