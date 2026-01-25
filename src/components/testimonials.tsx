import React from "react";
import { Card, CardContent } from "./ui/card";
import { motion } from "motion/react";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      text: "Saransh is an exceptional developer who brings both deep technical expertise and a fantastic collaborative spirit to the team. He consistently delivered high-quality code and played a key role in our firm. His problem-solving skills and dedication are a huge asset to our team.",
      author: "Gayathri S, Director at Morgan Stanley",
      authorLinkedin: "https://www.linkedin.com/in/gayathri-shankaran-79560b151/",
    },
    {
      id: 2,
      text: "Saransh's dedication is commendable. He's a quick learner, constantly driven to improve, and his passion for coding is truly inspiring.",
      author: "Akansha Srivastava, Founder at Erino",
      authorLinkedin: "https://www.linkedin.com/in/akansha-srivastava/",
    },
    {
      id: 3,
      text: "It was a pleasure working with Saransh. His technical skills are top-notch, and he consistently goes above and beyond to ensure project success.",
      author: "Kuenzang, Co-founder at Erino",
      authorLinkedin: "https://www.linkedin.com/in/kuenzang-sherub/",
    },
    {
      id: 4,
      text: "Saransh showed remarkable proficiency in frontend development. He adapted quickly to our workflow and technologies, making an immediate impact.",
      author: "Vaibhav Agarwal, CEO at Falcon AI",
      authorLinkedin: "https://www.linkedin.com/in/mrvaibhav98/",
    },
    {
      id: 5,
      text: "Saransh is a great coder with the right mindset. He's a self-starter who takes initiative, and his impressive technical skills and problem-solving approach were invaluable.",
      author: "Rishab Raj, Founder at STRMLY",
      authorLinkedin: "https://www.linkedin.com/in/rishab-raj-34281122a",
    },
  ];

  return (
    <Card>
      <CardContent>
        <div className="grid gap-4 mt-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="w-full">
                <CardContent className="pt-6">
                  <blockquote className="text-lg italic mb-4">"{testimonial.text}"</blockquote>

                  <a href={testimonial.authorLinkedin} target="_blank" rel="noopener noreferrer">
                    <p className="font-semibold text-right underline underline-offset-2">{testimonial.author}</p>
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default Testimonials;
