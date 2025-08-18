import { useState } from "react";
import { FaChevronDown, FaChevronUp, FaQuestion } from "react-icons/fa";
import HomeContainer from "../../utils/HomeContainer";

const faqs = [
  {
    question: "What is TaskHive?",
    answer:
      "TaskHive is a platform where buyers can post tasks and workers can complete them to earn rewards. It ensures trust, transparency, and efficiency.",
  },
  {
    question: "How do I become a worker?",
    answer:
      "Simply sign up, verify your account, and browse tasks available. You can submit your work directly through TaskHive.",
  },
  {
    question: "Can I be both a buyer and a worker?",
    answer:
      "Yes! You can post tasks as a buyer and also complete tasks as a worker using the same account.",
  },
  {
    question: "Is there a fee for withdrawals?",
    answer:
      "A minimal transaction fee may apply depending on the payment gateway selected for withdrawal.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <HomeContainer className="custombg mt-10">
      <section className="">
        <h2 className="homeheadercss text-blue-400 gap-5">
          <FaQuestion></FaQuestion>Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="collapse collapse-plus boxcss cardbg"
            >
              <input
                type="checkbox"
                checked={openIndex === index}
                onChange={() => toggleFAQ(index)}
                className="peer"
              />
              <div className="collapse-title text-lg font-medium flex justify-between items-center">
                {faq.question}
                {openIndex === index ? <FaChevronUp /> : <FaChevronDown />}
              </div>
              <div className="collapse-content">
                <p className="text-base-content/80">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </HomeContainer>
  );
};

export default FAQ;
