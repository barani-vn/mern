
import React from "react";
import "./Course.css";

const courses = [
  {
    title: "Web Development",
    category: "Development",
    price: "₹1,999",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
  },
  {
    title: "UI/UX Design",
    category: "Design",
    price: "₹1,499",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600"
  },
  {
    title: "Digital Marketing",
    category: "Marketing",
    price: "₹999",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600"
  }
];

function Course() {
  return (
    <section className="courses" id="courses">
      <div className="section-heading">
        <h2>Explore Our Courses</h2>
        <p>Learn valuable skills with our expert-led courses.</p>
      </div>

      <div className="course-container">
        {courses.map((course, index) => (
          <div className="course-card" key={index}>
            <img src={course.image} alt={course.title} />

            <div className="course-info">
              <span>{course.category}</span>
              <h3>{course.title}</h3>
              <div className="course-bottom">
                <h4>{course.price}</h4>
                <button>Enroll Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Course;
